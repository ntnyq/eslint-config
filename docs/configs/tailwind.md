---
pageClass: page-config
sidebarDepth: 0
---

# Tailwind CSS

## 🔌 Plugins

- [eslint-plugin-better-tailwindcss](https://github.com/schoero/eslint-plugin-better-tailwindcss)

The preset loads the plugin when it detects `tailwindcss` or `@tailwindcss/vite`. Set `tailwind: true` or pass an options object to enable it explicitly. Set `tailwind: false` to skip detection, installation prompts and plugin loading.

In an interactive terminal, the preset asks before installing missing packages as development dependencies. CI and non-interactive runs skip the prompt. Install the plugin before running ESLint there.

```sh
pnpm add -D eslint-plugin-better-tailwindcss
```

The plugin resolves `tailwindcss` from the project directory. If only `@tailwindcss/vite` is installed, add `tailwindcss` as a direct dependency too.

## Default rules

| Rule                                           | Severity | Tailwind CSS |
| ---------------------------------------------- | -------- | ------------ |
| `better-tailwindcss/no-concatenated-classes`   | Error    | v3 and v4    |
| `better-tailwindcss/no-duplicate-classes`      | Error    | v3 and v4    |
| `better-tailwindcss/no-unnecessary-whitespace` | Error    | v3 and v4    |
| `better-tailwindcss/enforce-canonical-classes` | Error    | v4           |
| `better-tailwindcss/no-conflicting-classes`    | Error    | v4           |
| `better-tailwindcss/no-deprecated-classes`     | Warning  | v4           |

With the default Tailwind CSS v4 theme and a root font size of 16px, `eslint --fix` converts `w-[8px]` to `w-2` and `mt-[16px]` to `mt-4`.

Class sorting and line wrapping are left to your formatter. Unknown classes are allowed so that component styles and third-party CSS can coexist with Tailwind utilities.

In Vue templates, the Tailwind duplicate class check replaces `vue/no-duplicate-class-names` within the selected files. Disabling the Tailwind check or explicitly configuring the Vue rule preserves your Vue setting.

## Options

- `entryPoint` specifies the CSS entry file for Tailwind CSS v4. Set it to include custom utilities and theme values in class checks.
- `rootFontSize` sets the root font size in pixels used by `enforce-canonical-classes`. It defaults to `16`. For a project with a 20px root font size, set `tailwind: { rootFontSize: 20 }` so that `w-[10px]` becomes `w-2`.
- `tailwindConfig` specifies the config file for Tailwind CSS v3 when automatic discovery does not find it.
- `files` limits checks to matching paths. By default the rules apply to files already selected by ESLint. Enable the corresponding parser for Vue, Svelte, Astro or HTML.
- `overrides` changes individual rules or enables additional plugin rules.

## Example

Enable unknown class checks for a Tailwind CSS v4 project with a custom theme.

```js
import { defineESLintConfig } from '@ntnyq/eslint-config'

export default defineESLintConfig({
  tailwind: {
    entryPoint: './src/app.css',
    files: ['src/**/*.{ts,tsx,vue}'],
    overrides: {
      'better-tailwindcss/no-unknown-classes': 'warn',
    },
  },
})
```

## :mag: Implementation

- [Config source](https://github.com/ntnyq/eslint-config/blob/main/src/configs/tailwind.ts)
