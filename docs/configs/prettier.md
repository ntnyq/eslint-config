---
pageClass: page-config
sidebarDepth: 0
---

# Prettier

The preset uses Prettier when installed and [oxfmt](./oxfmt) is missing or disabled. If both are installed, set `oxfmt: false` to select Prettier.

## 🔌 Plugins

- [eslint-plugin-prettier](https://github.com/prettier/eslint-plugin-prettier)

## Options

### disabledFiles

Glob of built-in disabled files.

- **Type**: `string[]`
- **Default**: `[GLOB_SVG, GLOB_TOML, GLOB_ASTRO, GLOB_SVELTE]`

### severity

Rule severity.

- **Type**: `'error' | 'warn'`
- **Default**: `'warn'`

### userDisabledFiles

Glob of user custom disabled files.

- **Type**: `string[]`
- **Default**: `[]`

### overrides

ESLint rule entries.

- **Type**: `Rules`

## Frontend Scenario Example

Use this config in a typical frontend project by enabling it directly or adding a focused override:

```js
import { defineESLintConfig } from '@ntnyq/eslint-config'

export default defineESLintConfig({
  oxfmt: false,
  prettier: {
    severity: 'warn',
  },
})
```

## :mag: Implementation

- [Config source](https://github.com/ntnyq/eslint-config/blob/main/src/configs/prettier.ts)
