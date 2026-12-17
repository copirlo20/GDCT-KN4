// Nhạc đóng gói sẵn trong assets/audio/. Thêm/bớt file MP3 thì sửa danh sách này (docs/05 §4).

/* eslint-disable @typescript-eslint/no-require-imports */
/** audio_key → asset MP3 đóng gói (Metro chỉ đóng gói được require tĩnh). */
export const AUDIO_MAP: Readonly<Record<string, number>> = {
  'song-01': require('../../assets/audio/song-01.mp3'),
  'song-02': require('../../assets/audio/song-02.mp3'),
  'song-03': require('../../assets/audio/song-03.mp3'),
  'song-04': require('../../assets/audio/song-04.mp3'),
  'song-05': require('../../assets/audio/song-05.mp3'),
  'song-06': require('../../assets/audio/song-06.mp3'),
  'song-07': require('../../assets/audio/song-07.mp3'),
  'song-08': require('../../assets/audio/song-08.mp3'),
  'song-09': require('../../assets/audio/song-09.mp3'),
  'song-10': require('../../assets/audio/song-10.mp3'),
  'song-11': require('../../assets/audio/song-11.mp3'),
  'song-12': require('../../assets/audio/song-12.mp3'),
  'song-13': require('../../assets/audio/song-13.mp3'),
  'song-14': require('../../assets/audio/song-14.mp3'),
  'song-15': require('../../assets/audio/song-15.mp3'),
};
