// @ts-check

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import js from '@eslint/js'
import ts from '@typescript-eslint/eslint-plugin'
import { defineConfig } from 'eslint/config'
import jsdoc from 'eslint-plugin-jsdoc'
import sonarjs from 'eslint-plugin-sonarjs'
import tsdoc from 'eslint-plugin-tsdoc'
import globals from 'globals'

// The plugin types this flat preset as a legacy config, but exports an array.
const tsRecommended = /** @type {import('eslint').Linter.Config[]} */ (
  /** @type {unknown} */ (ts.configs['flat/recommended'])
)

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
        js.configs.recommended,
        comments.recommended,
        sonarjs.configs.recommended
      ],
      languageOptions: {
        ecmaVersion: 'latest',
        globals: { ...globals.node, document: 'readonly', navigator: 'readonly', window: 'readonly' }
      }
    },
    // Include custom TypeScript files in the preset's ESLint compatibility layer.
    ...tsRecommended.map(config => ({ ...config, files: tsFiles })),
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
    ...(jsx ? [{
      name: '@eslint-recommended/eslint-config-typescript/jsx',
      files: ['**/*.jsx'],
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } }
    }] : []),
    {
      name: '@eslint-recommended/eslint-config-typescript/commonjs',
      files: ['**/*.{cjs,cts}'],
      languageOptions: { sourceType: 'commonjs' }
    }
  ])
}
