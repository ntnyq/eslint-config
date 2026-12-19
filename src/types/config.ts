/**
 * @file Config options
 */

import type {
  ConfigAntfuOptions,
  ConfigAstroOptions,
  ConfigCommandOptions,
  ConfigDeMorganOptions,
  ConfigDependOptions,
  ConfigESLintCommentsOptions,
  ConfigESLintPluginOptions,
  ConfigGitHubActionOptions,
  ConfigGitIgnoreOptions,
  ConfigHtmlOptions,
  ConfigIgnoresOptions,
  ConfigImportXOptions,
  ConfigJavaScriptOptions,
  ConfigJsdocOptions,
  ConfigJsoncOptions,
  ConfigMarkdownOptions,
  ConfigNodeOptions,
  ConfigNtnyqOptions,
  ConfigOxfmtOptions,
  ConfigPerfectionistOptions,
  ConfigPiniaOptions,
  ConfigPnpmOptions,
  ConfigPrettierOptions,
  ConfigRegexpOptions,
  ConfigShellOptions,
  ConfigSortOptions,
  ConfigSpecialsOptions,
  ConfigSvelteOptions,
  ConfigSVGOOptions,
  ConfigTailwindOptions,
  ConfigTestOptions,
  ConfigTomlOptions,
  ConfigTypeScriptOptions,
  ConfigUnicornOptions,
  ConfigUnoCSSOptions,
  ConfigUnusedImportsOptions,
  ConfigVueOptions,
  ConfigYmlOptions,
} from '../configs'
import type { OptionsShareable } from './options'

/**
 * Config factory options
 */
export interface ConfigOptions {
  /**
   * @private
   */
  __DEV__?: boolean

  /**
   * Shareable options
   */
  shareable?: OptionsShareable

  /**
   * Configs enabled by default
   * @pg
   */
  command?: ConfigCommandOptions
  eslintComments?: ConfigESLintCommentsOptions
  ignores?: ConfigIgnoresOptions
  javascript?: ConfigJavaScriptOptions
  node?: ConfigNodeOptions

  /**
   * Configs below can be disabled
   * @pg
   */
  antfu?: boolean | ConfigAntfuOptions
  deMorgan?: boolean | ConfigDeMorganOptions
  depend?: boolean | ConfigDependOptions
  githubAction?: boolean | ConfigGitHubActionOptions
  gitignore?: boolean | ConfigGitIgnoreOptions
  importX?: boolean | ConfigImportXOptions
  jsdoc?: boolean | ConfigJsdocOptions
  jsonc?: boolean | ConfigJsoncOptions
  markdown?: boolean | ConfigMarkdownOptions
  ntnyq?: boolean | ConfigNtnyqOptions
  oxfmt?: boolean | ConfigOxfmtOptions
  perfectionist?: boolean | ConfigPerfectionistOptions
  pinia?: boolean | ConfigPiniaOptions
  prettier?: boolean | ConfigPrettierOptions
  regexp?: boolean | ConfigRegexpOptions
  sort?: boolean | ConfigSortOptions
  specials?: boolean | ConfigSpecialsOptions
  tailwind?: boolean | ConfigTailwindOptions
  test?: boolean | ConfigTestOptions
  toml?: boolean | ConfigTomlOptions
  typescript?: boolean | ConfigTypeScriptOptions
  unicorn?: boolean | ConfigUnicornOptions
  unocss?: boolean | ConfigUnoCSSOptions
  vue?: boolean | ConfigVueOptions
  yml?: boolean | ConfigYmlOptions

  /**
   * Configs below are disabled by default
   * @pg
   */
  astro?: boolean | ConfigAstroOptions
  eslintPlugin?: boolean | ConfigESLintPluginOptions
  html?: boolean | ConfigHtmlOptions
  pnpm?: boolean | ConfigPnpmOptions
  shell?: boolean | ConfigShellOptions
  svelte?: boolean | ConfigSvelteOptions
  svgo?: boolean | ConfigSVGOOptions
  unusedImports?: boolean | ConfigUnusedImportsOptions
}
