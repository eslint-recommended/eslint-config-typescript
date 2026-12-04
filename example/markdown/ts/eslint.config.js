import markdown from '@eslint/markdown'
import { recommended } from '../../../index.js'
import tsParser from '@typescript-eslint/parser'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  ...recommended(),
  markdown.configs.processor,
  {
    // neostandard skips code blocks, so set the parser for virtual TypeScript files explicitly.
    files: ['**/*.md/*.ts'],
    languageOptions: { parser: tsParser }
  }
])
