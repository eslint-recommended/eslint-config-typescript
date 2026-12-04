import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'
import config from './index.js'

export default defineConfig([
  ...config,
  {
    files: ['example/**'],
    rules: { 'no-console': 'off' }
  },
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    extends: [tseslint.configs.disableTypeChecked]
  }
])
