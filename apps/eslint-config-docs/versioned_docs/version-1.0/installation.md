---
sidebar_position: 3
sidebar_label: Installation
description: How to install this package using npm, yarn or pnpm?
title: Installation
---

# Installation

:::note
In case you are upgrading to eslint **v9 or above** , please check the [migration guide](./migration/eslint-8_to_9.md).
:::

You'll first need to install [ESLint](https://eslint.org/). If you project is a monorepo, consider creating a separate eslint-config for each package.

Please do refer the official docs to [install eslint](https://eslint.org/docs/latest/use/getting-started) if needed.

### Eslint 9 and above

```babash
npm i eslint --save-dev
```
```bash
yarn add -D eslint
```
```bash
pnpm add -D eslint
```

Next, install `@nish1896/eslint-flat-config`.

```bash
npm install @nish1896/eslint-flat-config  --save-dev
```
```bash
yarn add -D @nish1896/eslint-flat-config
```
```bash
pnpm add -D @nish1896/eslint-flat-config
```

### Setup

Paste the following scripts in your `package.json` file

```bash
"lint": "eslint",
"lint:fix": "eslint --fix"
```

The first script will check for lint warnings in your code while the second script will format code as per the rules specified in the eslint configuration of your application. The remaining warnings or errors need to be manually fixed by the developer.

:::tip
You can also add *"lint"* command to your `package.json` file through command line.

```bash
npm pkg set scripts.lint="eslint --fix ."
```
:::

After that, you can run ESLint on any file or directory like this:

```bash
npx eslint yourfile.js
```
```bash
yarn eslint yourfile.jsx
```
```bash
pnpm eslint yourfile.tsx
```

This config extends the following plugins - 
- [@stylistic/eslint-plugin](https://www.npmjs.com/package/@stylistic/eslint-plugin) - 2.9.0
- [eslint-plugin-react](https://www.npmjs.com/package/eslint-plugin-react) - 7.37.1
- [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks) - 5.0.0
- [eslint-plugin-jsx-a11y](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) - 6.10.0
- [typescript-eslint](https://www.npmjs.com/package/typescript-eslint) - 8.10.0

:::note
As of March 15, 2025, the latest version of [@stylistic/eslint-plugin](https://www.npmjs.com/package/@stylistic/eslint-plugin) is `4.2.0`. Upgrading to this version would introduce breaking changes for this package.

This migration will be implemented in the next major version update for this package.
:::
