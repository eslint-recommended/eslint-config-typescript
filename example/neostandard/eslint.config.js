import { neostandard } from 'neostandard'
import { recommended } from '../../index.js'

export default [
  ...neostandard({ ts: true, filesTs: ['**/*.{mts,cts}'] }),
  ...recommended()
]
