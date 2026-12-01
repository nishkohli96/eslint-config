---
sidebar_position: 4
sidebar_label: Usage
description: How to set up @nish1896/eslint-flat-config for Node.js, React, Vite and Next.js apps with ESLint 10, modify rules and fix duplicate plugin errors.
title: Usage
---

# Usage

This guide explains how to use the package with ESLint version 10. It provides module imports tailored for [Node.js](https://nodejs.org/en), [React](https://react.dev/), [Vite](https://vite.dev/) or [Next.js](https://nextjs.org/) applications, ensuring compatibility and streamlined integration for diverse project environments.

This package has been modularized into the following independent components, enabling developers to apply rules specific to their framework and whether their project uses **TypeScript**:

- `js`: [Eslint](https://eslint.org/docs/latest/rules/) and [stylistic](https://eslint.style/packages/js) rules for javascript
- `ts`: TypeScript-specific rules, including [stylistic](https://eslint.style/packages/ts) and [typescript-eslint](https://typescript-eslint.io/rules/)
- `jsx`: Rules for [React](https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules), [React Hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks), [JSX A11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/tree/main?tab=readme-ov-file#supported-rules), and [stylistic JSX](https://eslint.style/packages/jsx)
- `next`:  Includes additional JSX rules along with the ones from `eslint-plugin-next` package 
- `next-ts`: [Typescript-eslint](https://typescript-eslint.io/rules/) and [Stylistic-ts](https://eslint.style/packages/ts) rules tailored for [Next.js](https://nextjs.org/) apps.

Example applications that utilize the `eslint-flat-config` can be viewed [here](https://github.com/nishkohli96/eslint-config/tree/main/examples/eslint-v10).

Version **4** of this package requires ESLint **v10**. For ESLint 9, see the [v3 docs](/v3/usage). The `ts` and `next-ts` modules use `typescript-eslint`, which supports `typescript` **below 6.1** only, so pin it to `~6.0` if your starter ships TypeScript 7.

:::note
If you are upgrading from **version 3** of this package, please refer the [migration guide](./migration.md).
:::

If you have specified `"type": "module"` in the `package.json` of your application, create a `eslint.config.js` file, else use `eslint.config.mjs` file. 

```bash
touch eslint.config.mjs
```

## Node.js

The `js` import extends the recommended rules of [ESLint](https://eslint.org/docs/latest/rules/) and adds [stylistic](https://eslint.style/packages/js) rules. Use the `ts` import for TypeScript.

```js title="eslint.config.mjs"
import jsConfig from '@nish1896/eslint-flat-config/js';

export default [
  ...jsConfig,
  {
    rules: {}
  }
];
```

<h4>With Typescript</h4>

```js title="eslint.config.mjs"
import jsConfig from '@nish1896/eslint-flat-config/js';
import tsConfig from '@nish1896/eslint-flat-config/ts';

export default [
  ...jsConfig,
  ...tsConfig,
  {
    rules: {}
  }
];
```

## React & Vite

Use both `js` and `jsx` rules from the package for React and Vite applications.

:::note
The latest `create-vite` templates use [Oxlint](https://oxc.rs/docs/guide/usage/linter) by default, which does not read `eslint.config.mjs`. Choose the **ESLint** option when scaffolding, or install `eslint` in the project, to use this package.
:::

```js title="eslint.config.mjs"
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

<h4>With Typescript</h4>

```js title="eslint.config.mjs"
import jsConfig from '@nish1896/eslint-flat-config/js';
import tsConfig from '@nish1896/eslint-flat-config/ts';
import jsxConfig from '@nish1896/eslint-flat-config/jsx';

export default [
  ...jsConfig,
  ...tsConfig,
  ...jsxConfig,
  {
    rules: {}
  }
];
```

## Next.js

A dedicated ESLint configuration for [Next.js](https://nextjs.org/) applications integrates seamlessly with the `create-next-app` boilerplate, which sets up projects using Next.js **version 16**. This simplifies setup, ensuring compatibility and optimized linting rules tailored for Next.js applications.

The `next` and `next-ts` modules in this package consolidates rules from both `jsx` and `typescript` configurations, extending the respective [stylistic](https://eslint.style/packages/default) plugin. It leverages the `typescript-eslint` and other React plugins provided by [eslint-config-next](https://www.npmjs.com/package/eslint-config-next), ensuring no need to duplicate plugin configurations for Next.js projects and to prevent the [redefine plugin error](#duplicate-import-error).

```js title="eslint.config.mjs"
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import jsConfig from '@nish1896/eslint-flat-config/js';
import nextConfig from '@nish1896/eslint-flat-config/next';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...jsConfig,
  ...nextConfig,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts'
  ])
]);

export default eslintConfig;
```

### With Typescript

```js title="eslint.config.mjs"
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import jsConfig from '@nish1896/eslint-flat-config/js';
import nextConfig from '@nish1896/eslint-flat-config/next';
import nextTsConfig from '@nish1896/eslint-flat-config/next-ts';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...jsConfig,
  ...nextConfig,
  ...nextTsConfig,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts'
  ])
]);

export default eslintConfig;
```

## Duplicate Import Error

For ESLint 10, the error _**"Cannot redefine plugin @typescript-eslint"**_ or anything similar occurs because the `@typescript-eslint` plugin is initialized twice: once from the `ts` config of this package and then from your current configuration. To fix this:

- Remove `@typescript-eslint` from the plugins key in your ESLint config.
- Let the `ts` module of **@nish1896/eslint-flat-config** manage the plugin initialization.
- Configure or turn off any rule in the `rules` key of eslint config.

This approach ensures no duplication while retaining flexibility for rule customization.

## Modify Rules

To add a new rule, turn off or modify the existing list of rules, append the `rules` in your _eslint configuration file_.

```js
{
  rules: {
    "<new-rule>": "error",
    "no-unused-vars": "off",
    "@typescript-eslint/no-unused-vars": "off", // for TypeScript files
    "id-length": ["warn", { min: 3, max: 20 }]
  }
}
```

To disable one or more rules throughout the file, add this at the top of your file.

```
/* eslint-disable  @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any */
```

To disable one or more rules in the next line,

```
// eslint-disable-next-line <rule1>, <rule2>
```

or

```
/* eslint-disable-next-line <rule1>, <rule2> */
```

:::warning
The syntax below won't work, ESLint ignores `/** */` (JSDoc) comments

```
/** eslint-disable-next-line  @typescript-eslint/no-unused-vars */
```

:::

To run linting on your codebase,

```bash
npm run lint
```
```bash
yarn lint
```
```bash
pnpm lint
```

For formatting non-js like `.css`, `.html` files you can use prettier alongside eslint. Prettier configuration, `.prettierignore` and usage of eslint with prettier in `pre-commit` hook can be referenced from my [react-node-ts-monorepo](https://github.com/nishkohli96/react-node-ts-monorepo/blob/main/package.json).
