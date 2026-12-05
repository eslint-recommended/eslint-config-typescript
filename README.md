**English** | [日本語](README.ja.md)

[![npm version](https://img.shields.io/npm/v/@eslint-recommended/eslint-config-typescript)](https://www.npmjs.com/package/@eslint-recommended/eslint-config-typescript)
[![lint](https://github.com/eslint-recommended/eslint-config-typescript/actions/workflows/lint.yml/badge.svg)](https://github.com/eslint-recommended/eslint-config-typescript/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# @eslint-recommended/eslint-config-typescript

Recommended ESLint Flat Config for TypeScript

## ✨ Concept

- Use this preset for TypeScript projects, including projects that also contain JavaScript. A single `recommended()` call configures both languages.
- Uses ESLint's [recommended rules](https://eslint.org/docs/latest/use/configure/configuration-files#use-predefined-configurations) to catch common JavaScript errors.
- Uses [typescript-eslint's recommended rules](https://typescript-eslint.io/users/configs/#recommended) for TypeScript without requiring a TypeScript project configuration.
- Supports the latest JavaScript syntax available in ESLint.
- Includes only general-purpose plugins in the shared preset.
- Applies each plugin's recommended settings for code quality and documentation comments.

## ✅ Requirements

- [Node.js](https://nodejs.org/en) `^22.22.2 || >=24.15.0`
- [ESLint](https://eslint.org/) `^10.4.0`
- [TypeScript](https://www.typescriptlang.org/) `>=4.8.4 <6.1.0`

## ⬇️ Installation

**[npm](https://docs.npmjs.com/)**

```sh
npm i -D @eslint-recommended/eslint-config-typescript
```

**[Yarn](https://yarnpkg.com/)**

```sh
yarn add -D @eslint-recommended/eslint-config-typescript
```

**[pnpm](https://pnpm.io/)**

```sh
pnpm add -D @eslint-recommended/eslint-config-typescript
```

## ⚙️ Configuration files

Choose the format of your ESLint configuration file. See the [ESLint configuration file guide](https://eslint.org/docs/latest/use/configure/configuration-files) for the available formats.

### JavaScript configuration

#### ES modules

Use `eslint.config.mjs` or `eslint.config.js` in a package with `"type": "module"`.

```javascript
import { recommended } from '@eslint-recommended/eslint-config-typescript'

export default recommended()
```

#### CommonJS

Use `eslint.config.cjs` or `eslint.config.js` in a package that uses CommonJS.

```javascript
const { recommended } = require('@eslint-recommended/eslint-config-typescript')

module.exports = recommended()
```

### TypeScript configuration

On Node.js, install [`jiti`](https://github.com/unjs/jiti) 2.2.0 or later to use ESLint's default TypeScript config loader. See the [ESLint guide to TypeScript configuration files](https://eslint.org/docs/latest/use/configure/configuration-files#typescript-configuration-files) for details.

```sh
npm i -D jiti
```

#### ES modules

Use `eslint.config.mts` or `eslint.config.ts` in a package with `"type": "module"`.

```typescript
import { recommended } from '@eslint-recommended/eslint-config-typescript'

export default recommended()
```

#### CommonJS

Use `eslint.config.cts` or `eslint.config.ts` in a package that uses CommonJS.

```typescript
const { createRequire } = require('node:module')
const { recommended } = createRequire(__filename)('@eslint-recommended/eslint-config-typescript')

module.exports = recommended()
```

## 📖 Usage

Run ESLint from your project root.

```sh
npx eslint .
```

By default, the preset lints JavaScript (`.js`, `.mjs`, `.cjs`, `.jsx`) and TypeScript (`.ts`, `.mts`, `.cts`, `.tsx`).

To run ESLint as an npm script, add a `lint` entry to `scripts` in `package.json`.

```json
{
  "scripts": {
    "lint": "eslint ."
  }
}
```

Run the script from your project root.

```sh
npm run lint
```

## ⚙️ Options and customization

By default, `recommended()` lints JavaScript files (`.js`, `.mjs`, `.cjs`, `.jsx`) and TypeScript files (`.ts`, `.mts`, `.cts`, `.tsx`). Use the options below to add file patterns.

### `filesJs`

Adds glob patterns for files that should receive JavaScript and JSDoc rules.

| Type | Default |
| --- | --- |
| `string[]` | `[]` |

See the configuration examples for [HTML](example/html/eslint.config.js) and [Vue with JavaScript](example/vue/js/eslint.config.js).

### `filesTs`

Adds glob patterns for files that should receive TypeScript and TSDoc rules.

| Type | Default |
| --- | --- |
| `string[]` | `[]` |

See the [Vue with TypeScript configuration example](example/vue/ts/eslint.config.js) for how to lint TypeScript inside `.vue` files.

### Override rules and ignore files

Add a config entry after `recommended()` to enable additional rules, disable existing rules, or change their severity or options. Use `globalIgnores()` for generated directories.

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

### Apply the config to specific files

Use `files` with `extends` to restrict the preset to files that match your glob patterns. The example below applies it under `src/`. See the [ESLint guide to combining config arrays](https://eslint.org/docs/latest/use/configure/combine-configs#apply-a-config-array) for details.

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

### Configure environment globals

If your code uses runtime globals such as `process` or `window`, configure `languageOptions.globals` for the relevant files. See [ESLint's guide to predefined globals](https://eslint.org/docs/latest/use/configure/language-options#predefined-global-variables).

### Combine with other configs

Add other shared configs to the same Flat Config array as `recommended()`. Later entries take precedence when settings conflict.

#### neostandard

To use [neostandard](https://github.com/neostandard/neostandard), run `npm i -D neostandard` and apply it after `recommended()`.

```javascript
import { recommended } from '@eslint-recommended/eslint-config-typescript'
import { neostandard } from 'neostandard'

export default [
  ...recommended(),
  ...neostandard({ ts: true })
]
```

To include `.mts` and `.cts` in neostandard's scope, add `filesTs: ['**/*.{mts,cts}']` alongside `ts: true`. If ESLint reports that `@typescript-eslint` is defined twice, deduplicate [`@typescript-eslint/eslint-plugin`](https://typescript-eslint.io/packages/eslint-plugin/) so both configs use the same installation.

##### Use newer syntax

neostandard 0.14.1 sets the syntax version to ES2022. To use newer syntax, append this entry to the config array.

```javascript
{
  files: ['**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
  languageOptions: { ecmaVersion: 'latest' }
}
```

##### Lint CommonJS files

neostandard treats files in its scope as ES modules. To parse `.cjs` and `.cts` files as CommonJS, append this entry to the config array.

```javascript
{
  files: ['**/*.{cjs,cts}'],
  languageOptions: { sourceType: 'commonjs' }
}
```

## 📂 Examples

- [JavaScript](example/js/)
- [TypeScript](example/ts/)
- [JSX](example/jsx/)
- [TSX](example/tsx/)
- [JavaScript in HTML](example/html/)
- [JavaScript code blocks in Markdown](example/markdown/js/)
- [TypeScript code blocks in Markdown](example/markdown/ts/)
- [Vue with JavaScript](example/vue/js/)
- [Vue with TypeScript](example/vue/ts/)
- [neostandard](example/neostandard/)

Install the repository's development dependencies and run the examples from the repository root.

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

## 🧩 Included configs and plugins

- [@eslint/js](https://github.com/eslint/eslint/tree/main/packages/js) — ESLint's recommended rules for JavaScript.
- [typescript-eslint](https://typescript-eslint.io/) — Recommended rules for TypeScript.
- [@eslint-community/eslint-plugin-eslint-comments](https://github.com/eslint-community/eslint-plugin-eslint-comments) — ESLint directive comment checks.
- [eslint-plugin-jsdoc](https://github.com/gajus/eslint-plugin-jsdoc) — JSDoc checks for JavaScript and TSDoc-compatible checks for TypeScript.
- [eslint-plugin-tsdoc](https://tsdoc.org/pages/packages/eslint-plugin-tsdoc/) — TSDoc syntax checks.

## 🧑‍💻 Development

See the [Contributing Guide](CONTRIBUTING.md) for environment setup, checks, and documentation updates.

## 🏷️ Badge

Use this badge to show that your project uses ESLint Recommended.

[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

Markdown:

```md
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)
```

HTML:

```html
<a href="https://github.com/eslint-recommended"><img src="https://img.shields.io/badge/eslint-recommended-%234B32C3" alt="ESLint Recommended"></a>
```

## 🔗 Related packages

- [@eslint-recommended/eslint-config](https://www.npmjs.com/package/@eslint-recommended/eslint-config)
