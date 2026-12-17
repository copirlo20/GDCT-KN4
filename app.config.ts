import type { ExpoConfig } from 'expo/config';

// Bundle ID đã xác nhận (docs/08 D18, Q1). Không đổi được sau khi lên store.
const APP_ID = 'vn.kiemngu.cd4.gdct';

const config: ExpoConfig = {
  name: 'GDCT KN4',
  slug: 'gdct-kn4',
  version: '1.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'gdctkn4',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: APP_ID,
    buildNumber: '1',
    supportsTablet: true,
    icon: './assets/images/icon.png',
    infoPlist: { ITSAppUsesNonExemptEncryption: false },
  },
  android: {
    package: APP_ID,
    // Tăng mỗi lần phát hành bản mới (appVersionSource: local trong eas.json).
    versionCode: 1,
    adaptiveIcon: {
      backgroundColor: '#1556B8',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    output: 'single',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#1E6FD9',
        image: './assets/images/splash-icon.png',
        imageWidth: 96,
      },
    ],
    // FTS5 bật mặc định trong expo-sqlite; khai báo tường minh để không bị tắt nhầm (docs/03 §8).
    ['expo-sqlite', { enableFTS: true }],
    // App không ghi âm và không phát nền ở v1 (NFR-07, D20): tắt quyền micro và background audio.
    [
      'expo-audio',
      {
        microphonePermission: false,
        recordAudioAndroid: false,
        enableBackgroundRecording: false,
        enableBackgroundPlayback: false,
      },
    ],
    'expo-asset',
    // Font nạp lúc chạy bằng useFonts() với tên cố định (giống nhau trên Android/iOS/Expo Go) — D23.
    'expo-font',
  ],
  experiments: {
    typedRoutes: false,
    reactCompiler: true,
  },
};

export default config;
