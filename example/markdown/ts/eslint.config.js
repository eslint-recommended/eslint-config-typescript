import markdown from '@eslint/markdown'
import { recommended } from '../../../index.js'
export default [
  ...recommended(),
  ...markdown.configs.processor
]
