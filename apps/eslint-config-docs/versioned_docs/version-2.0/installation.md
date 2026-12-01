---
sidebar_position: 3
sidebar_label: Installation
description: How to install this package using npm, yarn or pnpm?
title: Installation
---

# Installation

You'll first need to install [ESLint](https://eslint.org/). If you project is a monorepo, consider creating a separate eslint-config for each package.

Please do refer the official docs to [install eslint](https://eslint.org/docs/latest/use/getting-started) if needed.

### Eslint 9 and above

```babash
npm i eslint@9 --save-dev
```
```bash
yarn add -D eslint@9
```
```bash
pnpm add -D eslint@9
```

Next, install `@nish1896/eslint-flat-config`.

```bash
npm install @nish1896/eslint-flat-config@2  --save-dev
```
```bash
yarn add -D @nish1896/eslint-flat-config@2 @eslint/js@9
```
```bash
pnpm add -D @nish1896/eslint-flat-config@2
```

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
- [@stylistic/eslint-plugin](https://www.npmjs.com/package/@stylistic/eslint-plugin)
  - [@stylistic/eslint-plugin-js](https://www.npmjs.com/package/@stylistic/eslint-plugin-js)
  - [@stylistic/eslint-plugin-ts](https://www.npmjs.com/package/@stylistic/eslint-plugin-ts)
  - [@stylistic/eslint-plugin-jsx](https://www.npmjs.com/package/@stylistic/eslint-plugin-jsx)
  - [@stylistic/eslint-plugin-plus](https://www.npmjs.com/package/@stylistic/eslint-plugin-plus)
- [eslint-plugin-react](https://www.npmjs.com/package/eslint-plugin-react)
- [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks)
- [eslint-plugin-jsx-a11y](https://www.npmjs.com/package/eslint-plugin-jsx-a11y) 
- [typescript-eslint](https://www.npmjs.com/package/typescript-eslint)
