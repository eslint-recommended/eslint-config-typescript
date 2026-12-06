import type { Linter } from 'eslint'

export interface Options {
  /** Additional JavaScript file patterns. */
  filesJs?: string[]
  /** Additional TypeScript file patterns. */
  filesTs?: string[]
  /** TypeScript ESLint flat configs to share with another preset. Defaults to the bundled recommended configs. */
  typescriptConfigs?: readonly Linter.Config[]
}

export function recommended(options?: Options): Linter.Config[]
