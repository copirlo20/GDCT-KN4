import {
  createAudioPlayer,
  setAudioModeAsync,
  type AudioPlayer,
  type AudioSource,
  type AudioStatus,
} from 'expo-audio';
import { getNetworkStateAsync } from 'expo-network';
import { create } from 'zustand';

import { AUDIO_MAP } from '@/generated/audio-map';

export type QueueItem = {
  key: string;
  number: number;
  title: string;
  composer: string | null;
  /** Khóa MP3 đóng gói trong app (AUDIO_MAP), phát offline. */
  audioKey: string | null;
  /** Link phát trực tuyến (D30), dùng khi không có MP3 đóng gói. */
  audioUrl: string | null;
};

export type PlayerError = 'offline' | 'loadFailed';

type PlayerState = {
  queue: QueueItem[];
  index: number; // -1 = chưa phát gì
  playing: boolean;
  /** Đang tải nguồn trực tuyến (chưa phát được). */
  loading: boolean;
  /** Lỗi của bài `errorKey` (mất mạng / không tải được). */
  error: PlayerError | null;
  errorKey: string | null;
  currentTime: number;
  duration: number;
  /** Phát bài `index` của hàng đợi. */
  playQueue: (queue: QueueItem[], index: number) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  stop: () => void;
};

/** Thời gian chờ tối đa để tải nguồn trực tuyến trước khi báo lỗi. */
const LOAD_TIMEOUT_MS = 20_000;

function localSource(item: QueueItem | undefined): number | undefined {
  return item?.audioKey ? AUDIO_MAP[item.audioKey] : undefined;
}

export function hasAudio(item: QueueItem | undefined): boolean {
  return localSource(item) !== undefined || !!item?.audioUrl;
}

/** Bài phát qua mạng (không có MP3 đóng gói). */
export function isStreaming(item: QueueItem | undefined): boolean {
  return localSource(item) === undefined && !!item?.audioUrl;
}

async function isOnline(): Promise<boolean> {
  try {
    const s = await getNetworkStateAsync();
    // isInternetReachable có thể là null khi chưa xác định → chỉ chặn khi chắc chắn mất mạng.
    return s.isConnected !== false && s.isInternetReachable !== false;
  } catch {
    return true;
  }
}

let player: AudioPlayer | null = null;
let loadTimer: ReturnType<typeof setTimeout> | null = null;
/** Tăng mỗi lần nạp bài mới; kết quả của lần nạp cũ bị bỏ qua. */
let loadSeq = 0;

function clearLoadTimer() {
  if (loadTimer) clearTimeout(loadTimer);
  loadTimer = null;
}

/** Một trình phát duy nhất cho cả app (BR-13). Tạo lần đầu khi cần. */
function getPlayer(onStatus: (s: AudioStatus) => void): AudioPlayer {
  if (player) return player;
  void setAudioModeAsync({
    playsInSilentMode: true, // FR-05.5
    shouldPlayInBackground: false, // D20
    interruptionMode: 'doNotMix',
  }).catch(() => undefined);
  player = createAudioPlayer(null);
  player.addListener('playbackStatusUpdate', onStatus);
  return player;
}

function findWithAudio(queue: QueueItem[], from: number, step: 1 | -1): number {
  for (let i = from; i >= 0 && i < queue.length; i += step) {
    if (hasAudio(queue[i])) return i;
  }
  return -1;
}

/** Trình phát bài hát (F05): hàng đợi, tự chuyển bài, thanh phát thu gọn, phát trực tuyến. */
export const usePlayer = create<PlayerState>((set, get) => {
  const onStatus = (s: AudioStatus) => {
    const patch: Partial<PlayerState> = {
      playing: s.playing,
      currentTime: s.currentTime,
      duration: s.duration || get().duration,
    };
    if (s.isLoaded && get().loading) {
      clearLoadTimer();
      patch.loading = false;
    }
    set(patch);
    if (s.didJustFinish) {
      const { queue, index } = get();
      const nextIndex = findWithAudio(queue, index + 1, 1);
      if (nextIndex >= 0) void load(nextIndex, true);
      else if (player) {
        // Phải pause trước seekTo(0), nếu không expo-audio phát lặp lại từ đầu mãi.
        player.pause();
        void player.seekTo(0);
      }
    }
  };

  const fail = (key: string, error: PlayerError) => {
    clearLoadTimer();
    player?.pause();
    set({ loading: false, playing: false, error, errorKey: key });
  };

  const load = async (index: number, autoplay: boolean) => {
    const item = get().queue[index];
    if (!item || !hasAudio(item)) return;
    const seq = ++loadSeq;
    clearLoadTimer();
    const local = localSource(item);
    set({
      index,
      currentTime: 0,
      duration: 0,
      error: null,
      errorKey: null,
      loading: local === undefined,
    });

    let source: AudioSource;
    if (local !== undefined) source = local;
    else {
      const online = await isOnline();
      if (seq !== loadSeq) return; // người dùng đã chọn bài khác trong lúc chờ
      if (!online) {
        fail(item.key, 'offline');
        return;
      }
      source = { uri: item.audioUrl ?? '' };
      loadTimer = setTimeout(() => {
        if (seq === loadSeq && get().loading) fail(item.key, 'loadFailed');
      }, LOAD_TIMEOUT_MS);
    }
    const p = getPlayer(onStatus);
    p.replace(source);
    if (autoplay) p.play();
  };

  return {
    queue: [],
    index: -1,
    playing: false,
    loading: false,
    error: null,
    errorKey: null,
    currentTime: 0,
    duration: 0,
    playQueue: (queue, index) => {
      const { queue: cur, index: curIndex, error, errorKey } = get();
      const target = queue[index];
      const sameSong = curIndex >= 0 && cur[curIndex]?.key === target?.key;
      set({ queue });
      // Cùng bài và không lỗi → tiếp tục phát; bài đang lỗi → nạp lại (thử lại).
      if (sameSong && !(error && errorKey === target?.key)) {
        set({ index });
        if (player && !player.playing) player.play();
        return;
      }
      void load(index, true);
    },
    toggle: () => {
      const { index, error, loading } = get();
      if (index < 0) return;
      if (error) {
        void load(index, true); // thử lại
        return;
      }
      if (!player || loading) return;
      if (player.playing) player.pause();
      else {
        const { currentTime, duration } = get();
        if (duration > 0 && currentTime >= duration - 0.25) void player.seekTo(0);
        player.play();
      }
    },
    next: () => {
      const i = findWithAudio(get().queue, get().index + 1, 1);
      if (i >= 0) void load(i, true);
    },
    prev: () => {
      const { currentTime, index, queue } = get();
      if (currentTime > 3 && player) {
        void player.seekTo(0);
        return;
      }
      const i = findWithAudio(queue, index - 1, -1);
      if (i >= 0) void load(i, true);
      else if (player) void player.seekTo(0);
    },
    seek: (seconds) => {
      if (player) void player.seekTo(Math.max(0, seconds));
      set({ currentTime: seconds });
    },
    stop: () => {
      ++loadSeq;
      clearLoadTimer();
      if (player) {
        player.pause();
        void player.seekTo(0);
      }
      set({
        index: -1,
        playing: false,
        loading: false,
        error: null,
        errorKey: null,
        currentTime: 0,
      });
    },
  };
});

/** Bài đang nạp/phát; `undefined` khi chưa phát gì. Dùng làm selector: `usePlayer(selectCurrent)`. */
export function selectCurrent(s: Pick<PlayerState, 'queue' | 'index'>): QueueItem | undefined {
  return s.index >= 0 ? s.queue[s.index] : undefined;
}

/** Khóa bài đang nạp/phát. */
export function selectCurrentKey(s: Pick<PlayerState, 'queue' | 'index'>): string | undefined {
  return selectCurrent(s)?.key;
}
