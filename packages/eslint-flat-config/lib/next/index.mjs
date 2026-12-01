import reactVersion from '../common/react-version.mjs';
/**
 * Adding stylistic jsx rules alongside the eslint rules from
 * "eslint-plugin-next" which includes recommended rule-sets
 * from the following ESLint plugins:
 * - eslint-plugin-react
 * - eslint-plugin-react-hooks
 * - eslint-plugin-jsx-a11y
 *
 * Reference -
 * https://nextjs.org/docs/app/api-reference/config/eslint
 */

import globals from 'globals';
import stylistic from '@stylistic/eslint-plugin';
import ignoreDirsFiles from '../common/ignores.mjs';

const nextConfig = [
  {
    name: '@nish1896/eslint-flat-config/next',
    files: ['**/*.{jsx,tsx}'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.serviceworker,
        React: 'readonly'
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: reactVersion,
        'jsx-runtime': true
      }
    },
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      '@stylistic/jsx-child-element-spacing': 'warn',
      '@stylistic/jsx-closing-bracket-location': 'warn',
      '@stylistic/jsx-curly-brace-presence': ['warn', {
        props: 'never',
        children: 'never'
      }],
      '@stylistic/jsx-curly-newline': ['warn', 'consistent'],
      '@stylistic/jsx-curly-spacing': 'warn',
      '@stylistic/jsx-equals-spacing': 'warn',
      '@stylistic/jsx-first-prop-new-line': ['warn', 'multiline-multiprop'],
      '@stylistic/jsx-indent-props': ['warn', 2],
      '@stylistic/jsx-max-props-per-line': ['warn', {
        maximum: { single: 2, multi: 1 }
      }],
      '@stylistic/jsx-one-expression-per-line': [
        'warn',
        { allow: 'literal' }
      ],
      '@stylistic/jsx-pascal-case': 'warn',
      '@stylistic/jsx-quotes': ['warn', 'prefer-double'],
      '@stylistic/jsx-self-closing-comp': 'warn',
      '@stylistic/jsx-shorthand-boolean': 'warn',
      '@stylistic/jsx-shorthand-fragment': 'warn',
      '@stylistic/jsx-wrap-multilines': [
        'warn',
        {
          arrow: 'parens-new-line',
          assignment: 'parens-new-line',
          condition: 'parens-new-line',
          declaration: 'parens-new-line',
          logical: 'parens-new-line',
          return: 'parens-new-line'
        }
      ],
      'jsx-a11y/anchor-ambiguous-text': 'error',
      'jsx-a11y/control-has-associated-label': 'error',
      'no-alert': 'warn',
      'react/react-in-jsx-scope': 'off',
      'react/jsx-filename-extension': [
        'warn',
        {
          extensions: ['.tsx', '.jsx']
        }
      ]
    },
  },
  {
    ignores: ignoreDirsFiles
  }
];

export default nextConfig;
