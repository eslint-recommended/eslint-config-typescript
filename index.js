// @ts-check

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import { defineConfig } from 'eslint/config'
import jsdoc from 'eslint-plugin-jsdoc'
import regexp from 'eslint-plugin-regexp'
import sonarjs from 'eslint-plugin-sonarjs'
import tsdoc from 'eslint-plugin-tsdoc'
import unicorn from 'eslint-plugin-unicorn'
import { neostandard } from 'neostandard'
import tseslint from 'typescript-eslint'

export const recommended = defineConfig([
  ...neostandard({ ts: true }),
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
    extends: [
      comments.recommended,
      unicorn.configs.recommended,
      sonarjs.configs.recommended,
      regexp.configs['flat/recommended']
    ],
    rules: {
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      // Conflicts with eslint-plugin-regexp.
      'unicorn/better-regex': 'off'
    }
  },
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    extends: [jsdoc.configs['flat/recommended']]
  },
  {
    files: ['**/*.{ts,mts,cts,tsx}'],
    extends: [tseslint.configs.recommendedTypeCheckedOnly],
    languageOptions: { parserOptions: { projectService: true } },
    plugins: { tsdoc },
    rules: {
      '@typescript-eslint/explicit-function-return-type': ['error', {
        allowExpressions: true,
        allowHigherOrderFunctions: true,
        allowTypedFunctionExpressions: true,
        allowDirectConstAssertionInArrowFunctions: true
      }],
      'tsdoc/syntax': 'warn'
    }
  },
  {
    files: ['**/*.{cjs,cts}'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { 'unicorn/prefer-module': 'off' }
  }
])
