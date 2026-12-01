# Vite + Oxlint

React + TypeScript app that lints with [Oxlint](https://oxc.rs/docs/guide/usage/linter) using the rules of `@nish1896/eslint-flat-config`.

Oxlint cannot load an ESLint config directly, so `.oxlintrc.json` is generated from `eslint.config.mjs` with [`@oxlint/migrate`](https://github.com/oxc-project/oxlint-migrate). Stylistic rules run through Oxlint's [JS plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins.html) (alpha), which needs `@stylistic/eslint-plugin` as a direct dependency.

```bash
pnpm lint
pnpm lint:fix
```

After upgrading the config package, regenerate `.oxlintrc.json`:

```bash
pnpm lint:migrate
```

`--merge` does not update existing entries, so first delete the `overrides` key from `.oxlintrc.json`. Keep the rest of the file for your own rules. Some rules are not migrated (experimental or unsupported in Oxlint); add `--details` to the command to list them.
