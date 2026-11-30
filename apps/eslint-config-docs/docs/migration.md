---
sidebar_position: 6
sidebar_label: Migration
description: Migration guide from v4 to v5 for @nish1896/eslint-flat-config.
title: Migration
---

# Migration Guide

Version **5** of `@nish1896/eslint-flat-config` moves to [@stylistic/eslint-plugin](https://www.npmjs.com/package/@stylistic/eslint-plugin) **v6**. It still needs ESLint `>=10` and Node.js `^20.19.0 || ^22.13.0 || >=24`, and your config file does not change.

## Upgrade the package

```bash
# npm
npm install @nish1896/eslint-flat-config@latest --save-dev

# yarn
yarn add -D @nish1896/eslint-flat-config@latest

# pnpm
pnpm add -D @nish1896/eslint-flat-config@latest
```

## Rule changes

These deprecated rules are replaced by [@stylistic/list-style](https://eslint.style/rules/list-style):

- `@stylistic/array-bracket-spacing`
- `@stylistic/function-call-argument-newline`
- `@stylistic/function-paren-newline`
- `@stylistic/object-curly-newline`
- `@stylistic/object-curly-spacing`

If your config turns any of them off or changes their options, move that setting to `@stylistic/list-style`.

New rules are also enabled as warnings, see the [stylistic rules](./rules/stylistic.md). Expect new warnings on the first run, most of which can be fixed with:

```bash
npx eslint --fix .
```

Refer the [ESLint Stylistic upgrade guide](https://eslint.style/guide/upgrade) if you configure stylistic rules yourself.
