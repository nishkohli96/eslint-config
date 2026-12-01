---
sidebar_position: 6
sidebar_label: Migration
description: Migration guide from eslint v8 to eslint v9 using @nish1896/eslint-flat-config.
title: Migration
---

# Migration Guide

**This migration guide will help you to use the flat config structure of eslint introduced from v9 onwards.** 

Due to eslint `v9`, which introduced a flat-config file, this package was created to make this repository one of the earliest eslint shareable configs to be compatible with the flat file structure.

- For eslint version ***9 and above***, use [@nish1896/eslint-flat-config](https://www.npmjs.com/package/@nish1896/eslint-flat-config).

## Migrate to eslint v9

To use eslint `v9`, make sure that the node version being used in your project matches the criteria below as per [eslint v9 migration docs](https://eslint.org/docs/latest/use/migrate-to-9.0.0#drop-old-node).

- Node.js v18.18.0 and above
- Node.js v20.9.0 and above
- Node.js v21 and above

Uninstall `@nish1896/eslint-config`.

```bash
npm uninstall @nish1896/eslint-config
```
```bash
yarn remove @nish1896/eslint-config
```
```bash
pnpm remove @nish1896/eslint-config
```

Install `@nish1896/eslint-flat-config`.
```bash
npm i --save-dev @nish1896/eslint-flat-config@1
```
```bash
yarn add -D @nish1896/eslint-flat-config@1 @eslint/js@9
```
```bash
pnpm add -D @nish1896/eslint-flat-config@1
```

Delete the `.eslintrc` or `.eslintrc.js` or `.eslintrc.json` file and create `eslint.config.mjs` file.

```bash
touch eslint.config.mjs
```

:::note
The `react` folder import from `@nish1896/eslint-config/react` has been renamed in this package and will be imported as `@nish1896/eslint-flat-config/jsx`.
:::

Add the following content to this file -

```js
import jsConfig from '@nish1896/eslint-flat-config/js';
import jsxConfig from '@nish1896/eslint-flat-config/jsx';

export default [
  ...jsConfig,
  ...jsxConfig, 
  {
    rules: {}
  }
];
```
