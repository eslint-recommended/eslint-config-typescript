// @ts-check

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import { defineConfig } from 'eslint/config'
import love from 'eslint-config-love'
import jsdoc from 'eslint-plugin-jsdoc'
import regexp from 'eslint-plugin-regexp'
import sonarjs from 'eslint-plugin-sonarjs'
import tsdoc from 'eslint-plugin-tsdoc'
import unicorn from 'eslint-plugin-unicorn'

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
    extends: [
      love,
      unicorn.configs.recommended,
      sonarjs.configs.recommended,
      regexp.configs['flat/recommended']
    ],
    rules: {
      ...comments.recommended.rules,
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      // Conflicts with eslint-plugin-regexp.
      'unicorn/better-regex': 'off'
    }
  },
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    extends: [jsdoc.configs['flat/recommended']],
    rules: { '@typescript-eslint/explicit-function-return-type': 'off' }
  },
  {
    files: ['**/*.{ts,mts,cts,tsx}'],
    plugins: { tsdoc },
    rules: { 'tsdoc/syntax': 'warn' }
  },
  {
    files: ['**/*.{cjs,cts}'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { 'unicorn/prefer-module': 'off' }
  }
])
