[![npm version](https://badge.fury.io/js/%40eslint-recommended%2Feslint-config-typescript.svg)](https://badge.fury.io/js/%40eslint-recommended%2Feslint-config-typescript)
[![lint](https://github.com/eslint-recommended/eslint-config-typescript/actions/workflows/lint.yml/badge.svg)](https://github.com/eslint-recommended/eslint-config-typescript/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# @eslint-recommended/eslint-config-typescript

Recommended ESLint Shareable Config for TypeScript

## Overview

`@eslint-recommended/eslint-config-typescript` is using following configurations and plugins.

- [neostandard](https://www.npmjs.com/package/neostandard)
- [typescript-eslint](https://typescript-eslint.io/)
- [eslint-plugin-unicorn](https://www.npmjs.com/package/eslint-plugin-unicorn)
- [eslint-plugin-sonarjs](https://www.npmjs.com/package/eslint-plugin-sonarjs)
- [@eslint-community/eslint-plugin-eslint-comments](https://www.npmjs.com/package/@eslint-community/eslint-plugin-eslint-comments)
- [eslint-plugin-jsdoc](https://www.npmjs.com/package/eslint-plugin-jsdoc)
- [eslint-plugin-tsdoc](https://www.npmjs.com/package/eslint-plugin-tsdoc)
- [eslint-plugin-regexp](https://www.npmjs.com/package/eslint-plugin-regexp)

## Requirements

- Node.js 22.22.2 or later in the 22.x line, or Node.js 24.15.0 or later
- ESLint 10.4 or later in the 10.x line
- TypeScript 4.8.4 through 6.0.x

## Installation

npm:

```sh
npm i -D @eslint-recommended/eslint-config-typescript
```

Yarn:

```sh
yarn add -D @eslint-recommended/eslint-config-typescript
```

pnpm:

```sh
pnpm add -D @eslint-recommended/eslint-config-typescript
```

## Usage

Import the shareable config from your [Flat Config](https://eslint.org/docs/latest/use/configure/configuration-files) file, such as `eslint.config.mjs`.

```js
import { recommended } from '@eslint-recommended/eslint-config-typescript'

export default recommended
```

TypeScript files use the project service for type-aware linting and should be included in your `tsconfig.json`. JavaScript files use neostandard and JSDoc rules without requiring a TypeScript project.

## Badge

You can use below badge to show that your project is using ESLint Recommended.

[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

Markdown:

```md
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)
```

HTML:

```html
<a href="https://github.com/eslint-recommended"><img src="https://img.shields.io/badge/eslint-recommended-%234B32C3" alt="ESLint Recommended"></a>
```

## Related Packages

- [@eslint-recommended/eslint-config](https://www.npmjs.com/package/@eslint-recommended/eslint-config)
