import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    rules: {
      eqeqeq: 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'no-implied-eval': 'error',
      'no-shadow': 'error'
    }
  },
  { files: ['js/**/*.js'], languageOptions: { globals: globals.browser } },
  { files: ['js/theme-boot.js'], languageOptions: { sourceType: 'script' } },
  // Os testes também executam funções dentro da página
  { files: ['**/*.cjs'], languageOptions: { sourceType: 'commonjs', globals: { ...globals.node, ...globals.browser } } }
];
