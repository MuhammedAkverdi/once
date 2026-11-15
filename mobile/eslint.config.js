// https://docs.expo.dev/guides/using-eslint/
const expoConfig = require('eslint-config-expo/flat');

// Not: global `ignores` nesnesi `defineConfig` sarmalayıcısında global olma
// özelliğini kaybediyor; bu yüzden düz dizi olarak dışa aktarılıyor.
module.exports = [
  { ignores: ['**/node_modules/**', '**/dist/**', '**/.expo/**'] },
  ...[].concat(expoConfig),
];