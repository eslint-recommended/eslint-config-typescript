import { neostandard, plugins } from 'neostandard'
import { recommended } from '../../index.js'

export default [
  ...recommended({ typescriptConfigs: plugins['typescript-eslint'].configs.recommended }),
  ...neostandard({ ts: true })
]
