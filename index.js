// @ts-check

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import jsdoc from 'eslint-plugin-jsdoc'
import sonarjs from 'eslint-plugin-sonarjs'
import tsdoc from 'eslint-plugin-tsdoc'
import { neostandard, plugins } from 'neostandard'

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
  const tsPlugin = /** @type {import('eslint').ESLint.Plugin & { configs: { 'flat/recommended': import('eslint').Linter.Config[] } }} */ (plugins['typescript-eslint'].plugin)

  return defineConfig([
    {
      name: '@eslint-recommended/eslint-config-typescript/javascript-recommended',
      files: jsFiles,
      extends: [js.configs.recommended]
    },
    {
      name: '@eslint-recommended/eslint-config-typescript/base',
      files: [...jsFiles, ...tsFiles],
      extends: [
        ...neostandard({ ts: true, files: filesJs, filesTs: tsFiles, noJsx: !jsx }),
        comments.recommended,
        sonarjs.configs.recommended
      ],
      // Override neostandard's ES2022 setting to allow the latest syntax ESLint supports.
      languageOptions: { ecmaVersion: 'latest' }
    },
    {
      name: '@eslint-recommended/eslint-config-typescript/typescript-recommended',
      files: tsFiles,
      // Use the plugin preset directly to avoid inferring tsconfig roots from the call stack.
      extends: [tsPlugin.configs['flat/recommended']]
    },
    {
      name: '@eslint-recommended/eslint-config-typescript/jsdoc',
      files: jsFiles,
      extends: [jsdoc.configs['flat/recommended']]
    },
    {
      name: '@eslint-recommended/eslint-config-typescript/tsdoc',
      files: tsFiles,
      extends: [jsdoc.configs['flat/recommended-tsdoc']],
      plugins: { tsdoc },
      rules: { 'tsdoc/syntax': 'warn' }
    },
    {
      name: '@eslint-recommended/eslint-config-typescript/commonjs',
      files: ['**/*.{cjs,cts}'],
      languageOptions: { sourceType: 'commonjs' }
    }
  ])
}
