# Migration Guide

**This migration guide will help you to use the latest version of the config.** 

Due to eslint v9, which introduced a flat-config file, this package was created to make this repository one of the earliest eslint shareable configs to be compatible with the flat file structure.

- For eslint version ***9 and above***, use [@nish1896/eslint-flat-config](https://www.npmjs.com/package/@nish1896/eslint-flat-config).

Similarly, the core package, [@stylistic/eslint-plugin](https://www.npmjs.com/package/@stylistic/eslint-plugin) which this package relies on, has been further split into the following specialized packages:

- [@stylistic/eslint-plugin-js](https://eslint.style/packages/js)
- [@stylistic/eslint-plugin-ts](https://eslint.style/packages/ts)
- [@stylistic/eslint-plugin-jsx](https://eslint.style/packages/jsx)
- [@stylistic/eslint-plugin-plus](https://eslint.style/packages/plus)

For ESLint v8, see the [legacy docs](/legacy/introduction).

This guide will help you migrate to ESLint v9 and transition to the latest recommended version of [@nish1896/eslint-flat-config](https://www.npmjs.com/package/@nish1896/eslint-flat-config).