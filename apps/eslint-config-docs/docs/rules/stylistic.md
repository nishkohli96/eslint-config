---
sidebar_position: 1
sidebar_label: Stylistic
description: Tabular list of Stylistic js, jsx and ts rules used in the @nish1896/eslint-flat-config package.
title: Stylistic Rules
---

# Stylistic

All rule names start with `@stylistic/` prefix.

## **JS Rules**

| Rule Name | Configuration 🔧|
|-|-|
|[arrow-parens](https://eslint.style/rules/arrow-parens)| `as-needed` |
|[arrow-spacing](https://eslint.style/rules/arrow-spacing)||
|[block-spacing](https://eslint.style/rules/block-spacing)||
|[brace-style](https://eslint.style/rules/brace-style)||
|[comma-spacing](https://eslint.style/rules/comma-spacing)||
|[computed-property-spacing](https://eslint.style/rules/computed-property-spacing)||
|[curly-newline](https://eslint.style/rules/curly-newline) | `{ consistent: true }` |
|[dot-location](https://eslint.style/rules/dot-location)| `property` |
|[eol-last](https://eslint.style/rules/eol-last)||
|[function-call-spacing](https://eslint.style/rules/function-call-spacing)||
|[indent](https://eslint.style/rules/indent)| `2, { ignoredNodes: ['PropertyDefinition[decorators]', 'MethodDefinition[decorators]', 'ClassBody.body > Decorator']}` |
|[indent-binary-ops](https://eslint.style/rules/indent-binary-ops)| 2 |
|[key-spacing](https://eslint.style/rules/key-spacing)||
|[linebreak-style](https://eslint.style/rules/linebreak-style)||
|[list-style](https://eslint.style/rules/list-style)||
|[max-len](https://eslint.style/rules/max-len)| 120 |
|[max-statements-per-line](https://eslint.style/rules/max-statements-per-line)||
|[multiline-ternary](https://eslint.style/rules/multiline-ternary)| `always-multiline`|
|[new-parens](https://eslint.style/rules/new-parens)| `always` |
|[newline-per-chained-call](https://eslint.style/rules/newline-per-chained-call)| `{ ignoreChainWithDepth: 2 }` |
|[no-extra-semi](https://eslint.style/rules/no-extra-semi)||
|[no-floating-decimal](https://eslint.style/rules/no-floating-decimal)||
|[no-mixed-spaces-and-tabs](https://eslint.style/rules/no-mixed-spaces-and-tabs)||
|[no-multi-spaces](https://eslint.style/rules/no-multi-spaces)||
|[no-multiple-empty-lines](https://eslint.style/rules/no-multiple-empty-lines)||
|[no-tabs](https://eslint.style/rules/no-tabs)||
|[no-trailing-spaces](https://eslint.style/rules/no-trailing-spaces)||
|[no-whitespace-before-property](https://eslint.style/rules/no-whitespace-before-property)||
|[nonblock-statement-body-position](https://eslint.style/rules/nonblock-statement-body-position)||
|[operator-linebreak](https://eslint.style/rules/operator-linebreak)| `before` |
|[padded-blocks](https://eslint.style/rules/padded-blocks)| `never` |
|[quotes](https://eslint.style/rules/quotes)| `single` |
|[rest-spread-spacing](https://eslint.style/rules/rest-spread-spacing)||
|[semi](https://eslint.style/rules/semi)||
|[semi-spacing](https://eslint.style/rules/semi-spacing)||
|[semi-style](https://eslint.style/rules/semi-style)||
|[space-before-blocks](https://eslint.style/rules/space-before-blocks)| `{ functions: 'always', classes: 'always', keywords: 'always' }` |
|[space-before-function-paren](https://eslint.style/rules/space-before-function-paren)| `{ anonymous: 'always', named: 'never', asyncArrow: 'always', catch: 'never' }` |
|[space-infix-ops](https://eslint.style/rules/space-infix-ops)||
|[space-unary-ops](https://eslint.style/rules/space-unary-ops)||
|[spaced-comment](https://eslint.style/rules/spaced-comment)||
|[switch-colon-spacing](https://eslint.style/rules/switch-colon-spacing)||
|[template-curly-spacing](https://eslint.style/rules/template-curly-spacing)||
|[template-tag-spacing](https://eslint.style/rules/template-tag-spacing)||
|[wrap-iife](https://eslint.style/rules/wrap-iife)| `inside` |
|[wrap-regex](https://eslint.style/rules/wrap-regex)||

View the full list of JavaScript rules [here](https://github.com/nishkohli96/eslint-config/blob/main/packages/eslint-flat-config/lib/js/index.mjs)

## **TS Rules**

|Rule Name| Configuration 🔧 |
|-|-|
|[member-delimiter-style](https://eslint.style/rules/member-delimiter-style)||
|[type-annotation-spacing](https://eslint.style/rules/ts/type-annotation-spacing)||
|[type-generic-spacing](https://eslint.style/rules/type-generic-spacing)||
|[type-named-tuple-spacing](https://eslint.style/rules/type-named-tuple-spacing)||

View the full list of Typescript rules [here](https://github.com/nishkohli96/eslint-config/blob/main/packages/eslint-flat-config/lib/ts/index.mjs)

## **JSX Rules**

|Rule Name|🔧|
|-|-|
|[jsx-child-element-spacing](https://eslint.style/rules/jsx-child-element-spacing)||
|[jsx-closing-bracket-location](https://eslint.style/rules/jsx-closing-bracket-location)||
|[jsx-curly-brace-presence](https://eslint.style/rules/jsx-curly-brace-presence)| `{ props: 'never', children: 'never' }` |
|[jsx-curly-newline](https://eslint.style/rules/jsx-curly-newline)| `consistent` |
|[jsx-curly-spacing](https://eslint.style/rules/jsx-curly-spacing)||
|[jsx-equals-spacing](https://eslint.style/rules/jsx-equals-spacing)||
|[jsx-first-prop-new-line](https://eslint.style/rules/jsx-first-prop-new-line)| `multiline-multiprop` |
|[jsx-indent-props](https://eslint.style/rules/jsx-indent-props)| 2 |
|[jsx-max-props-per-line](https://eslint.style/rules/jsx-max-props-per-line)| `{ maximum: { single: 2, multi: 1 } }` |
|[jsx-one-expression-per-line](https://eslint.style/rules/jsx-one-expression-per-line)| `{ allow: 'literal' }` |
|[jsx-pascal-case](https://eslint.style/rules/jsx-pascal-case)||
|[jsx-quotes](https://eslint.style/rules/jsx-quotes)| `prefer-double` |
|[jsx-self-closing-comp](https://eslint.style/rules/jsx-self-closing-comp)||
|[jsx-shorthand-boolean](https://eslint.style/rules/jsx-shorthand-boolean)||
|[jsx-shorthand-fragment](https://eslint.style/rules/jsx-shorthand-fragment)||
|[jsx-wrap-multilines](https://eslint.style/rules/jsx-wrap-multilines)| `parens-new-line` |

View the full list of JSX rules [here](https://github.com/nishkohli96/eslint-config/blob/main/packages/eslint-flat-config/lib/jsx/index.mjs)
