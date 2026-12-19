import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Linter } from 'eslint'
import { describe, expect, it, vi } from 'vitest'
import { configTailwind, defineESLintConfig } from '../src'

// Resolve the plugin's Tailwind CSS peer without installing it at the root.
const cwd = dirname(
  fileURLToPath(import.meta.resolve('eslint-plugin-better-tailwindcss')),
)
const linter = new Linter({ cwd })

describe('Tailwind CSS config', () => {
  it('should skip the plugin without Tailwind CSS or when disabled', async () => {
    vi.resetModules()
    const packages = new Set(['eslint-plugin-better-tailwindcss'])

    vi.doMock(import('local-pkg'), async importOriginal => ({
      ...(await importOriginal()),
      isPackageExists: name => packages.has(name),
    }))
    vi.doMock('eslint-plugin-better-tailwindcss', () => {
      throw new Error('Tailwind CSS plugin is unavailable')
    })

    try {
      const { defineESLintConfig } = await import('../src')
      const defaults = await defineESLintConfig()

      packages.add('tailwindcss')
      const disabled = await defineESLintConfig({ tailwind: false })

      for (const configs of [defaults, disabled]) {
        expect(configs.some(item => item.name === 'ntnyq/tailwind')).toBe(false)
      }
    } finally {
      vi.doUnmock('eslint-plugin-better-tailwindcss')
      vi.doUnmock('local-pkg')
    }
  })

  it('should enable the plugin explicitly and forward options', async () => {
    const enabled = await defineESLintConfig({ tailwind: true })

    expect(enabled.some(item => item.name === 'ntnyq/tailwind')).toBe(true)

    const configs = await defineESLintConfig({
      tailwind: {
        entryPoint: './src/app.css',
        files: ['src/**/*.vue'],
        overrides: { 'better-tailwindcss/no-duplicate-classes': 'off' },
      },
    })

    expect(configs.find(item => item.name === 'ntnyq/tailwind')).toMatchObject({
      files: ['src/**/*.vue'],
      settings: { 'better-tailwindcss': { entryPoint: './src/app.css' } },
      rules: { 'better-tailwindcss/no-duplicate-classes': 'off' },
    })
  })

  it('should replace arbitrary pixel values with canonical utilities', async () => {
    const configs = await configTailwind()
    const result = linter.verifyAndFix("cn('w-[8px] mt-[16px]')", configs, {
      filename: 'component.js',
    })

    expect(result.output).toBe("cn('w-2 mt-4')")
    expect(result.messages).toEqual([])
  })

  it('should use the configured root font size unless the rule is overridden', async () => {
    const code = "cn('w-[10px]')"
    const options = { filename: 'component.js' }
    const configs = await configTailwind({ rootFontSize: 20 })
    const disabled = await configTailwind({
      rootFontSize: 20,
      overrides: { 'better-tailwindcss/enforce-canonical-classes': 'off' },
    })

    expect(linter.verifyAndFix(code, configs, options).output).toBe("cn('w-2')")
    expect(linter.verifyAndFix(code, disabled, options).output).toBe(code)
  })

  it('should fix duplicate classes and report conflicting utilities', async () => {
    const configs = await configTailwind()
    const options = { filename: 'component.js' }
    const result = linter.verifyAndFix("cn('flex flex')", configs, options)

    expect(result.output).toBe("cn('flex')")
    expect(result.messages).toEqual([])
    expect(linter.verify("cn('flex hidden')", configs, options)).toContainEqual(
      expect.objectContaining({
        ruleId: 'better-tailwindcss/no-conflicting-classes',
        severity: 2,
      }),
    )
  })

  it('should report duplicate Vue classes once within each file scope', async () => {
    const configs = await defineESLintConfig({
      oxfmt: false,
      prettier: false,
      tailwind: { files: ['src/**/*.vue'] },
      vue: true,
    })
    const code = '<template><div class="flex flex" /></template>'

    for (const [filename, ruleId] of [
      ['src/Page.vue', 'better-tailwindcss/no-duplicate-classes'],
      ['other/Page.vue', 'vue/no-duplicate-class-names'],
    ]) {
      const messages = linter.verify(code, configs, { filename })

      expect(
        messages.filter(message => message.ruleId?.includes('duplicate-class')),
      ).toEqual([expect.objectContaining({ ruleId })])
    }
  })

  it('should preserve the Vue rule when either duplicate check is overridden', async () => {
    const disabled = await defineESLintConfig({
      tailwind: {
        overrides: { 'better-tailwindcss/no-duplicate-classes': [0] },
      },
      vue: true,
    })
    const custom = await defineESLintConfig({
      tailwind: true,
      vue: { overrides: { 'vue/no-duplicate-class-names': 'warn' } },
    })

    for (const configs of [disabled, custom]) {
      const tailwind = configs.find(item => item.name === 'ntnyq/tailwind')

      expect(tailwind?.rules).not.toHaveProperty('vue/no-duplicate-class-names')
    }
  })
})
