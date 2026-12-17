// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    ignores: ['dist/*', 'node_modules/*', 'src/generated/*', 'assets/*'],
  },
  {
    // CR-11: app chạy offline 100%, không gọi mạng.
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'fetch', message: 'CR-11: App không được gọi mạng.' },
        { name: 'XMLHttpRequest', message: 'CR-11: App không được gọi mạng.' },
        { name: 'WebSocket', message: 'CR-11: App không được gọi mạng.' },
        { name: 'EventSource', message: 'CR-11: App không được gọi mạng.' },
      ],
    },
  },
]);
