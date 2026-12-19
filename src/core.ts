/**
 * @file factory function to create ESLint config
 */

import { FlatConfigComposer } from 'eslint-flat-config-utils'
import {
  configAntfu,
  configAstro,
  configCommand,
  configDeMorgan,
  configDepend,
  configESLintComments,
  configESLintPlugin,
  configGitHubAction,
  configGitIgnore,
  configHtml,
  configIgnores,
  configImportX,
  configJavaScript,
  configJsdoc,
  configJsonc,
  configJSX,
  configMarkdown,
  configNode,
  configNtnyq,
  configOxfmt,
  configPerfectionist,
  configPinia,
  configPnpm,
  configPrettier,
  configRegexp,
  configShell,
  configSort,
  configSpecials,
  configSvelte,
  configSVGO,
  configTailwind,
  configTest,
  configToml,
  configTypeScript,
  configUnicorn,
  configUnoCSS,
  configUnusedImports,
  configVue,
  configYml,
} from './configs'
import { GLOB_SHELL } from './globs'
import {
  getOverrides,
  hasOxfmt,
  hasPinia,
  hasPrettier,
  hasTailwind,
  hasTypeScript,
  hasUnoCSS,
  hasVitest,
  hasVue,
  resolveSubOptions,
} from './utils'
import type {
  Awaitable,
  ConfigNames,
  ConfigOptions,
  ESLintConfig,
  TypedConfigItem,
} from './types'

/**
 * Config factory
 */
// eslint-disable-next-line @typescript-eslint/promise-function-async
export function defineESLintConfig(
  options: ConfigOptions = {},
  ...userConfigs: Awaitable<
    TypedConfigItem | TypedConfigItem[] | ESLintConfig[]
  >[]
): FlatConfigComposer<TypedConfigItem, ConfigNames> {
  const {
    /**
     * Shareable options
     */
    shareable = {},

    ignores: userIgnores = [],

    /**
     * Conditional by deps
     */
    vue: enableVue = hasVue(),
    pinia: enablePinia = hasPinia(),
    test: enableTest = hasVitest(),
    tailwind: enableTailwind = hasTailwind(),
    unocss: enableUnoCSS = hasUnoCSS(),
    typescript: enableTypeScript = shareable.typescript ?? hasTypeScript(),
    oxfmt: enableOxfmt = hasOxfmt(),
    prettier: enablePrettier = hasPrettier(),

    /**
     * Enabled by default
     */
    yml: enableYML = true,
    sort: enableSort = true,
    toml: enableTOML = true,
    jsonc: enableJSONC = true,
    antfu: enableAntfu = true,
    ntnyq: enableNtnyq = true,
    depend: enableDepend = true,
    regexp: enableRegexp = true,
    unicorn: enableUnicorn = true,
    deMorgan: enableDeMorgan = true,
    markdown: enableMarkdown = true,
    gitignore: enableGitIgnore = true,
    jsdoc: enableJsdoc = true,
    importX: enableImportX = true,
    specials: enableSpecials = true,
    githubAction: enableGitHubAction = true,
    perfectionist: enablePerfectionist = true,

    // disabled by default
    pnpm: enablePnpm = false,
    svgo: enableSVGO = false,
    html: enableHTML = false,
    shell: enableShell = false,
    astro: enableAstro = false,
    svelte: enableSvelte = false,
    eslintPlugin: enableESLintPlugin = false,
    unusedImports: enableUnusedImports = false,
  } = options
  const configs: Awaitable<TypedConfigItem | TypedConfigItem[]>[] = []
  const {
    ecmaVersion = 'latest',
    extraFileExtensions: shareableExtraFileExtensions = [],
  } = shareable
  const extraFileExtensions: string[] = [...shareableExtraFileExtensions]

  const useOxfmt = options.__DEV__ || !!enableOxfmt
  const usePrettier = options.__DEV__ || (!useOxfmt && !!enablePrettier)
  const usingFormatter = useOxfmt || usePrettier

  if (enableVue) {
    extraFileExtensions.push('.vue')
  }

  if (enableAstro) {
    extraFileExtensions.push('.astro')
  }

  if (enableSvelte) {
    extraFileExtensions.push('.svelte')
  }

  function mergeExtraFileExtensions(moduleExtensions: string[] = []): string[] {
    return [...new Set([...extraFileExtensions, ...moduleExtensions])]
  }

  if (enableGitIgnore) {
    configs.push(configGitIgnore(resolveSubOptions(options, 'gitignore')))
  }

  configs.push(
    configIgnores(userIgnores),
    configJSX(),
    configNode({
      overrides: getOverrides(options, 'node'),
    }),
    configCommand(resolveSubOptions(options, 'command')),
    configESLintComments({
      overrides: getOverrides(options, 'eslintComments'),
    }),
    configJavaScript({
      ecmaVersion,
      ...resolveSubOptions(options, 'javascript'),
      overrides: getOverrides(options, 'javascript'),
    }),
  )

  if (enableImportX) {
    configs.push(
      configImportX({
        typescript: !!enableTypeScript,
        ...resolveSubOptions(options, 'importX'),
        overrides: getOverrides(options, 'importX'),
      }),
    )
  }

  if (enableJsdoc) {
    configs.push(
      configJsdoc({
        overrides: getOverrides(options, 'jsdoc'),
        ...resolveSubOptions(options, 'jsdoc'),
      }),
    )
  }

  if (enablePerfectionist) {
    configs.push(
      configPerfectionist(resolveSubOptions(options, 'perfectionist')),
    )
  }

  if (enableUnicorn) {
    configs.push(
      configUnicorn({
        ...resolveSubOptions(options, 'unicorn'),
        overrides: getOverrides(options, 'unicorn'),
      }),
    )
  }

  if (enablePinia) {
    configs.push(
      configPinia({
        ...resolveSubOptions(options, 'pinia'),
        overrides: getOverrides(options, 'pinia'),
      }),
    )
  }

  if (enableDeMorgan) {
    configs.push(
      configDeMorgan({
        overrides: getOverrides(options, 'deMorgan'),
      }),
    )
  }

  if (enableRegexp) {
    configs.push(
      configRegexp({
        ...resolveSubOptions(options, 'regexp'),
        overrides: getOverrides(options, 'regexp'),
      }),
    )
  }

  if (enableTypeScript) {
    const typescriptOptions = resolveSubOptions(options, 'typescript')

    configs.push(
      configTypeScript({
        ecmaVersion,
        ...typescriptOptions,
        overrides: getOverrides(options, 'typescript'),
        extraFileExtensions: mergeExtraFileExtensions(
          typescriptOptions.extraFileExtensions,
        ),
      }),
    )
  }

  if (enableVue) {
    const vueOptions = resolveSubOptions(options, 'vue')

    configs.push(
      configVue({
        ecmaVersion,
        usingFormatter,
        typescript: !!enableTypeScript,
        ...vueOptions,
        overrides: getOverrides(options, 'vue'),
        extraFileExtensions: mergeExtraFileExtensions(
          vueOptions.extraFileExtensions,
        ),
      }),
    )
  }

  if (enableYML) {
    configs.push(
      configYml({
        usingFormatter,
        ...resolveSubOptions(options, 'yml'),
        overrides: getOverrides(options, 'yml'),
      }),
    )
  }

  if (enableTOML) {
    configs.push(
      configToml({
        ...resolveSubOptions(options, 'toml'),
        overrides: getOverrides(options, 'toml'),
      }),
    )
  }

  if (enableJSONC) {
    configs.push(
      configJsonc({
        usingFormatter,
        ...resolveSubOptions(options, 'jsonc'),
        overrides: getOverrides(options, 'jsonc'),
      }),
    )
  }

  if (enableAstro) {
    const astroOptions = resolveSubOptions(options, 'astro')

    configs.push(
      configAstro({
        ecmaVersion,
        typescript: !!enableTypeScript,
        ...astroOptions,
        overrides: getOverrides(options, 'astro'),
        extraFileExtensions: mergeExtraFileExtensions(
          astroOptions.extraFileExtensions,
        ),
      }),
    )
  }

  if (enableSvelte) {
    const svelteOptions = resolveSubOptions(options, 'svelte')

    configs.push(
      configSvelte({
        ecmaVersion,
        typescript: !!enableTypeScript,
        ...svelteOptions,
        overrides: getOverrides(options, 'svelte'),
        extraFileExtensions: mergeExtraFileExtensions(
          svelteOptions.extraFileExtensions,
        ),
      }),
    )
  }

  if (enableSort) {
    configs.push(configSort(resolveSubOptions(options, 'sort')))
  }

  if (enableTest) {
    configs.push(configTest(resolveSubOptions(options, 'test')))
  }

  if (enableTailwind) {
    const overrides = { ...getOverrides(options, 'tailwind') }
    const duplicateRule = overrides['better-tailwindcss/no-duplicate-classes']
    const severity = Array.isArray(duplicateRule)
      ? duplicateRule[0]
      : duplicateRule

    // Avoid duplicate reports only within the Tailwind file scope.
    if (
      enableVue &&
      severity !== 'off' &&
      severity !== 0 &&
      getOverrides(options, 'vue')['vue/no-duplicate-class-names'] === undefined
    ) {
      overrides['vue/no-duplicate-class-names'] ??= 'off'
    }

    configs.push(
      configTailwind({
        ...resolveSubOptions(options, 'tailwind'),
        overrides,
      }),
    )
  }

  if (enableUnoCSS) {
    configs.push(configUnoCSS(resolveSubOptions(options, 'unocss')))
  }

  if (enableAntfu) {
    configs.push(
      configAntfu({
        overrides: getOverrides(options, 'antfu'),
      }),
    )
  }

  if (enableDepend) {
    configs.push(
      configDepend({
        ...resolveSubOptions(options, 'depend'),
        overrides: getOverrides(options, 'depend'),
      }),
    )
  }

  if (enableNtnyq) {
    configs.push(
      configNtnyq({
        overrides: getOverrides(options, 'ntnyq'),
      }),
    )
  }

  if (enableGitHubAction) {
    configs.push(configGitHubAction(resolveSubOptions(options, 'githubAction')))
  }

  if (enableESLintPlugin) {
    configs.push(
      configESLintPlugin({
        overrides: getOverrides(options, 'eslintPlugin'),
      }),
    )
  }

  if (enablePnpm) {
    configs.push(configPnpm(resolveSubOptions(options, 'pnpm')))
  }

  if (enableSVGO) {
    configs.push(configSVGO(resolveSubOptions(options, 'svgo')))
  }

  if (enableUnusedImports) {
    configs.push(
      configUnusedImports({
        overrides: getOverrides(options, 'unusedImports'),
      }),
    )
  }

  // Apply Markdown snippet exceptions after unused-imports rules.
  if (enableMarkdown) {
    const markdownOptions = resolveSubOptions(options, 'markdown')

    configs.push(
      configMarkdown({
        ...markdownOptions,
        overrides: getOverrides(options, 'markdown'),
        extraFileExtensions: mergeExtraFileExtensions(
          markdownOptions.extraFileExtensions,
        ),
      }),
    )
  }

  const [oxfmtParserConfig, ...oxfmtRuleConfigs] = configOxfmt({
    ...resolveSubOptions(options, 'oxfmt'),
    overrides: getOverrides(options, 'oxfmt'),
  })

  if (enableHTML) {
    configs.push(
      configHtml(
        {
          ...resolveSubOptions(options, 'html'),
          overrides: getOverrides(options, 'html'),
        },
        useOxfmt ? oxfmtRuleConfigs : [],
      ),
    )
  }

  if (enableSpecials) {
    configs.push(configSpecials(resolveSubOptions(options, 'specials')))
  }

  if (enableShell) {
    configs.push(
      configShell({
        ...resolveSubOptions(options, 'shell'),
        overrides: getOverrides(options, 'shell'),
      }),
    )
  }

  const formatterConfigs: TypedConfigItem[] = []

  if (usePrettier) {
    formatterConfigs.push(
      ...configPrettier({
        ...resolveSubOptions(options, 'prettier'),
        overrides: getOverrides(options, 'prettier'),
      }),
    )
  }

  if (useOxfmt) {
    // Let dedicated language parsers take precedence over the plain parser.
    configs.unshift(oxfmtParserConfig)
    formatterConfigs.push(...oxfmtRuleConfigs)
  }

  const composer: FlatConfigComposer<TypedConfigItem, ConfigNames> =
    new FlatConfigComposer<TypedConfigItem, ConfigNames>(
      ...configs,

      // User custom configs
      ...userConfigs,

      // Keep formatter configs at last
      ...formatterConfigs,
    )

  if (enableShell) {
    const { files = [GLOB_SHELL] } = resolveSubOptions(options, 'shell')

    // Keep global JavaScript rules and formatter bridges out of shell scripts.
    return composer.setDefaultIgnores(ignores => [...ignores, ...files])
  }

  return composer
}
