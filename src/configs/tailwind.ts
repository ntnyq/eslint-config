import { isPackageExists } from 'local-pkg'
import { ensurePackages, interopDefault } from '../utils'
import type { OptionsFiles, OptionsOverrides, TypedConfigItem } from '../types'

/**
 * Options for {@link configTailwind}
 */
export interface ConfigTailwindOptions extends OptionsFiles, OptionsOverrides {
  /**
   * CSS entry point for Tailwind CSS v4
   */
  entryPoint?: string

  /**
   * Root font size in pixels for canonical class suggestions
   * @default 16
   */
  rootFontSize?: number

  /**
   * Path to the Tailwind CSS v3 configuration file
   */
  tailwindConfig?: string
}

/**
 * Lint Tailwind CSS classes in files handled by the configured parsers.
 *
 * @see {@link https://github.com/schoero/eslint-plugin-better-tailwindcss}
 * @example
 * await configTailwind({ entryPoint: './src/app.css' })
 */
export const configTailwind = async (
  options: ConfigTailwindOptions = {},
): Promise<TypedConfigItem[]> => {
  // The plugin resolves Tailwind CSS from the project, even with the Vite plugin.
  await ensurePackages([
    'eslint-plugin-better-tailwindcss',
    isPackageExists('tailwindcss') ? undefined : 'tailwindcss',
  ])

  const pluginTailwind = await interopDefault(
    import('eslint-plugin-better-tailwindcss'),
  )
  const { files, overrides, rootFontSize = 16, ...settings } = options

  return [
    {
      name: 'ntnyq/tailwind',
      ...(files ? { files } : {}),
      plugins: {
        'better-tailwindcss': pluginTailwind,
      },
      settings: {
        'better-tailwindcss': settings,
      },
      rules: {
        'better-tailwindcss/no-deprecated-classes': 'warn',
        'better-tailwindcss/enforce-canonical-classes': [
          'error',
          {
            collapse: true,
            logical: true,
            rootFontSize,
          },
        ],
        'better-tailwindcss/no-concatenated-classes': 'error',
        'better-tailwindcss/no-conflicting-classes': 'error',
        'better-tailwindcss/no-duplicate-classes': 'error',
        'better-tailwindcss/no-unnecessary-whitespace': 'error',

        ...overrides,
      },
    },
  ]
}
