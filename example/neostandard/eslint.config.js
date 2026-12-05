import { neostandard } from 'neostandard'
import { recommended } from '../../index.js'

export default [
  ...recommended(),
  ...neostandard({ ts: true, filesTs: ['**/*.{mts,cts}'] }),
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
    languageOptions: { ecmaVersion: 'latest' }
  },
  {
    files: ['**/*.{cjs,cts}'],
    languageOptions: { sourceType: 'commonjs' }
  }
]
