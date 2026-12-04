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

/**
 * @param {object} [options] - Options for file matching and JSX support.
 * @param {string[]} [options.filesJs] - Additional JavaScript file patterns.
 * @param {string[]} [options.filesTs] - Additional TypeScript file patterns.
 * @param {boolean} [options.jsx] - Whether to include JSX and TSX files.
 * @returns {import('eslint').Linter.Config[]} A flat config array.
 */
export function recommended ({ filesJs = [], filesTs = [], jsx = true } = {}) {
  const jsFiles = ['**/*.{js,mjs,cjs}', ...(jsx ? ['**/*.jsx'] : []), ...filesJs]
  const tsFiles = ['**/*.{ts,mts,cts}', ...(jsx ? ['**/*.tsx'] : []), ...filesTs]

  return defineConfig([
    {
      name: '@eslint-recommended/eslint-config-typescript/base',
      files: [...jsFiles, ...tsFiles],
      extends: [
        ...neostandard({ ts: true, files: filesJs, filesTs, noJsx: !jsx }),
        comments.recommended,
        sonarjs.configs.recommended,
        unicorn.configs.recommended,
        regexp.configs['flat/recommended']
      ],
      // Override neostandard's ES2022 setting to allow the latest syntax ESLint supports.
      languageOptions: { ecmaVersion: 'latest' },
      rules: {
        'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
        // Conflicts with eslint-plugin-regexp.
        'unicorn/better-regex': 'off'
      }
    },
    {
      name: '@eslint-recommended/eslint-config-typescript/jsdoc',
      files: jsFiles,
      extends: [jsdoc.configs['flat/recommended']]
    },
    {
      name: '@eslint-recommended/eslint-config-typescript/tsdoc',
      files: tsFiles,
      extends: [
        jsdoc.configs['flat/recommended-tsdoc'],
        tseslint.configs.recommendedTypeCheckedOnly
      ],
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
      name: '@eslint-recommended/eslint-config-typescript/commonjs',
      files: ['**/*.{cjs,cts}'],
      languageOptions: { sourceType: 'commonjs' },
      rules: { 'unicorn/prefer-module': 'off' }
    }
  ])
}
