import { create } from 'zustand';

export type Toast = { id: number; message: string; actionLabel?: string; onAction?: () => void };

type ToastState = {
  current: Toast | null;
  show: (
    message: string,
    action?: { label: string; onPress: () => void },
    durationMs?: number,
  ) => void;
  hide: () => void;
};

let timer: ReturnType<typeof setTimeout> | null = null;
let seq = 0;

/** Thông báo ngắn ở đáy màn hình, có thể kèm nút "Hoàn tác" (FR-07.1, docs/02 §5.9). */
export const useToast = create<ToastState>((set) => ({
  current: null,
  show: (message, action, durationMs = action ? 4000 : 2000) => {
    if (timer) clearTimeout(timer);
    const id = ++seq;
    set({ current: { id, message, actionLabel: action?.label, onAction: action?.onPress } });
    timer = setTimeout(
      () => set((s) => (s.current?.id === id ? { current: null } : s)),
      durationMs,
    );
  },
  hide: () => set({ current: null }),
}));
