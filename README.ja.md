[English](README.md) | **日本語**

[![npm version](https://img.shields.io/npm/v/@eslint-recommended/eslint-config-typescript)](https://www.npmjs.com/package/@eslint-recommended/eslint-config-typescript)
[![lint](https://github.com/eslint-recommended/eslint-config-typescript/actions/workflows/lint.yml/badge.svg)](https://github.com/eslint-recommended/eslint-config-typescript/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# @eslint-recommended/eslint-config-typescript

TypeScript向けの推奨 ESLint Flat Config

## ✨ コンセプト

- TypeScriptを使うプロジェクト向けのプリセットです。JavaScriptとTypeScriptが混在する場合も、`recommended()` を一度呼び出すだけで両方に設定が適用されます。
- ESLint公式の[推奨ルール](https://eslint.org/docs/latest/use/configure/configuration-files#use-predefined-configurations)でJavaScriptのよくあるミスを検出します。
- [typescript-eslintの推奨ルール](https://typescript-eslint.io/users/configs/#recommended)をTypeScriptに適用します。TypeScriptのプロジェクト設定は不要です。
- ESLintが対応する最新のJavaScript構文を使えます。
- 共有プリセットには、ライブラリやフレームワークを問わず使える汎用プラグインだけを含めます。
- 各プラグインの推奨設定を使って、コード品質とドキュメントコメントを検査します。

## ✅ 動作要件

- [Node.js](https://nodejs.org/en) `^22.22.2 || >=24.15.0`
- [ESLint](https://eslint.org/) `^10.4.0`
- [TypeScript](https://www.typescriptlang.org/) `>=4.8.4 <6.1.0`

## ⬇️ インストール

**[npm](https://docs.npmjs.com/)**

```sh
npm i -D eslint@^10.4.0 "typescript@>=4.8.4 <6.1.0" @eslint-recommended/eslint-config-typescript
```

**[Yarn](https://yarnpkg.com/)**

```sh
yarn add -D eslint@^10.4.0 "typescript@>=4.8.4 <6.1.0" @eslint-recommended/eslint-config-typescript
```

**[pnpm](https://pnpm.io/)**

```sh
pnpm add -D eslint@^10.4.0 "typescript@>=4.8.4 <6.1.0" @eslint-recommended/eslint-config-typescript
```

## ⚙️ 設定ファイル

プロジェクトに合ったESLint設定ファイルの形式を選びます。対応する形式は[ESLintの設定ファイルガイド](https://eslint.org/docs/latest/use/configure/configuration-files)を参照してください。

### JavaScript形式の設定ファイル

#### ES modules

`eslint.config.mjs` を使用します。`package.json` に `"type": "module"` がある場合は、`eslint.config.js` も使えます。

```javascript
import { recommended } from '@eslint-recommended/eslint-config-typescript'

export default recommended()
```

#### CommonJS

`eslint.config.cjs` を使用します。CommonJSを使うパッケージでは、`eslint.config.js` も使えます。

```javascript
const { recommended } = require('@eslint-recommended/eslint-config-typescript')

module.exports = recommended()
```

### TypeScript形式の設定ファイル

Node.jsでESLint標準のTypeScript設定ローダーを使うには、[`jiti`](https://github.com/unjs/jiti) 2.2.0以降をインストールします。詳しくは[ESLintのTypeScript設定ファイルガイド](https://eslint.org/docs/latest/use/configure/configuration-files#typescript-configuration-files)を参照してください。

```sh
npm i -D jiti
```

`eslint.config.mts` を使用します。`package.json` に `"type": "module"` がある場合は、`eslint.config.ts` も使えます。

```typescript
import { recommended } from '@eslint-recommended/eslint-config-typescript'

export default recommended()
```

CommonJSで設定を書く場合は、上の [`eslint.config.cjs` の例](#commonjs)を使ってください。

## 📖 使い方

プロジェクトのルートでESLintを実行します。

```sh
npx eslint .
```

既定でJavaScript（`.js`、`.mjs`、`.cjs`、`.jsx`）とTypeScript（`.ts`、`.mts`、`.cts`、`.tsx`）がlintの対象になります。

`console` や `process` など実行環境固有のグローバル変数を使う場合は、ESLintの [`languageOptions.globals`](https://eslint.org/docs/latest/use/configure/language-options#predefined-global-variables) で指定してください。

npmスクリプトとしてESLintを実行する場合は、`package.json` の `scripts` に `lint` を追加します。

```json
{
  "scripts": {
    "lint": "eslint ."
  }
}
```

プロジェクトのルートでスクリプトを実行します。

```sh
npm run lint
```

## ⚙️ オプションとカスタマイズ

`recommended()` は既定で JavaScriptの `.js`・`.mjs`・`.cjs`・`.jsx` と、TypeScriptの `.ts`・`.mts`・`.cts`・`.tsx` をlintの対象にします。以下のオプションで対象ファイルを追加したり、他のプリセットと TypeScript ESLint の設定を共有したりできます。

### `filesJs`

JavaScriptとJSDocのルールを適用するファイルのグロブパターンを追加します。

| 型 | 既定値 |
| --- | --- |
| `string[]` | `[]` |

設定例は、[HTML](example/html/eslint.config.js)と[Vue（JavaScript）](example/vue/js/eslint.config.js)を参照してください。

### `filesTs`

TypeScriptとTSDocのルールを適用するファイルのグロブパターンを追加します。

| 型 | 既定値 |
| --- | --- |
| `string[]` | `[]` |

`.vue` ファイル内のTypeScriptをlintする方法は、[VueのTypeScript設定例](example/vue/ts/eslint.config.js)を参照してください。

### `typescriptConfigs`

指定した TypeScript ESLint の Flat Config を、標準の TypeScript 拡張子と `filesTs` で追加したファイルに適用します。既定では同梱の TypeScript ESLint 推奨設定を使います。

他のプリセットが使う TypeScript ESLint インスタンスから設定を渡すと、パーサーとプラグインを共有できます。[neostandard の併用例](#neostandard)を参照してください。

### ルールの上書きとファイルの除外

ルールの追加や、既存ルールの有効・無効、重大度、オプションの変更は、`recommended()` の後に設定を追加して行います。生成先のディレクトリは `globalIgnores()` で除外できます。

```javascript
import { globalIgnores } from 'eslint/config'
import { recommended } from '@eslint-recommended/eslint-config-typescript'

export default [
  globalIgnores(['dist/']),
  ...recommended(),
  {
    rules: {
      'no-console': 'warn',
      'no-empty': ['error', { allowEmptyCatch: true }]
    }
  }
]
```

### 設定を特定のファイルに適用する

`files` と `extends` を使うと、プリセットの適用範囲をグロブパターンで絞れます。以下の例では、`src/` 配下の対象ファイルに適用します。詳しくは[ESLintの設定配列を組み合わせるガイド](https://eslint.org/docs/latest/use/configure/combine-configs#apply-a-config-array)を参照してください。

```javascript
import { defineConfig } from 'eslint/config'
import { recommended } from '@eslint-recommended/eslint-config-typescript'

export default defineConfig([
  {
    files: ['src/**'],
    extends: recommended()
  }
])
```

### 他の設定と併用する

他の共有設定は、`recommended()` が返す設定と同じ Flat Config の配列に追加できます。設定が競合する場合は、後に置いた方が優先されます。

#### neostandard

[neostandard](https://github.com/neostandard/neostandard)を使うには、`npm i -D neostandard` でインストールし、neostandard が使う TypeScript ESLint の推奨設定を `recommended()` に渡します。両方のプリセットが同じ TypeScript パーサーとプラグインを共有します。

```javascript
import { recommended } from '@eslint-recommended/eslint-config-typescript'
import { neostandard, plugins } from 'neostandard'

export default [
  ...recommended({ typescriptConfigs: plugins['typescript-eslint'].configs.recommended }),
  ...neostandard({ ts: true })
]
```

`.mts`・`.cts` にも適用するには、`neostandard()` のオプションに `filesTs: ['**/*.{mts,cts}']` を追加します。

必要に応じて、次の設定を配列の末尾に追加します。

- ES2022より新しい構文を使う場合は、対象ファイルの `languageOptions.ecmaVersion` を `'latest'` に設定します。
- `.cjs`・`.cts` をCommonJSとして扱うには、そのファイルの `languageOptions.sourceType` を `'commonjs'` に設定します。

## 📂 サンプル

- [JavaScript](example/js/)
- [TypeScript](example/ts/)
- [JSX](example/jsx/)
- [TSX](example/tsx/)
- [HTML内のJavaScript](example/html/)
- [Markdown内のJavaScriptコードブロック](example/markdown/js/)
- [Markdown内のTypeScriptコードブロック](example/markdown/ts/)
- [Vue（JavaScript）](example/vue/js/)
- [Vue（TypeScript）](example/vue/ts/)
- [neostandard](example/neostandard/)

開発依存をインストールし、リポジトリのルートでサンプルを実行します。

```sh
npm ci
npx eslint example/js
npx eslint example/ts
npx eslint example/jsx
npx eslint example/tsx
npx eslint example/html
npx eslint example/markdown/js
npx eslint example/markdown/ts
npx eslint example/vue/js
npx eslint example/vue/ts
npx eslint example/neostandard
```

## 🧩 使用している設定とプラグイン

- [@eslint/js](https://github.com/eslint/eslint/tree/main/packages/js) — ESLint公式のJavaScript向け推奨ルール
- [typescript-eslint](https://typescript-eslint.io/) — TypeScript向けの推奨ルール
- [@eslint-community/eslint-plugin-eslint-comments](https://github.com/eslint-community/eslint-plugin-eslint-comments) — ESLintの設定ディレクティブを含むコメントの検査
- [eslint-plugin-jsdoc](https://github.com/gajus/eslint-plugin-jsdoc) — JavaScriptのJSDoc検査と、TypeScriptのTSDoc互換の検査
- [eslint-plugin-tsdoc](https://tsdoc.org/pages/packages/eslint-plugin-tsdoc/) — TSDocの構文検査

## 🧑‍💻 開発

開発環境のセットアップ、検証、ドキュメントの更新方法は、[コントリビューションガイド](CONTRIBUTING.ja.md)を参照してください。

## 🏷️ バッジ

このバッジで、プロジェクトがESLint Recommendedを使っていることを示せます。

[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

**Markdown形式**

```md
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)
```

**HTML形式**

```html
<a href="https://github.com/eslint-recommended"><img src="https://img.shields.io/badge/eslint-recommended-%234B32C3" alt="ESLint Recommended"></a>
```

## 🔗 関連パッケージ

- [@eslint-recommended/eslint-config](https://www.npmjs.com/package/@eslint-recommended/eslint-config)
