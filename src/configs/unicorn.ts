import { pluginUnicorn } from '../eslint'
import type { OptionsOverrides, TypedConfigItem } from '../types'

/**
 * Built-in presets of `eslint-plugin-unicorn`
 */
const PLUGIN_UNICORN_PRESET = ['all', 'recommended', 'unopinionated'] as const

/**
 * Type of built-in presets of `eslint-plugin-unicorn`
 */
type UnicornPreset = (typeof PLUGIN_UNICORN_PRESET)[number]

/**
 * Options type of {@link configUnicorn}
 */
export type ConfigUnicornOptions = OptionsOverrides & {
  /**
   * Use a built-in preset
   */
  preset?: UnicornPreset
}

/**
 * Config for powerful rules
 *
 * @see {@link https://github.com/sindresorhus/eslint-plugin-unicorn}
 *
 * @param options - {@link ConfigUnicornOptions}
 * @returns ESLint configs
 */
export const configUnicorn = (
  options: ConfigUnicornOptions = {},
): TypedConfigItem[] => {
  if (options.preset && PLUGIN_UNICORN_PRESET.includes(options.preset)) {
    return [
      {
        name: `ntnyq/unicorn/${options.preset}`,
        plugins: {
          unicorn: pluginUnicorn,
        },
        rules: {
          ...pluginUnicorn.configs[options.preset].rules,

          // Overrides rules
          ...options.overrides,
        },
      },
    ]
  }

  return [
    {
      name: 'ntnyq/unicorn',
      plugins: {
        unicorn: pluginUnicorn,
      },
      rules: {
        /**
         * @pg Compatibility
         */
        'unicorn/explicit-length-check': 'off',
        /**
         * Conditional mutations
         */
        'unicorn/no-immediate-mutation': 'off',
        /**
         * @see https://caniuse.com/?search=globalThis
         */
        'unicorn/prefer-global-this': 'off',
        'unicorn/prefer-top-level-await': 'off',
        /**
         * @pg Assertion
         */
        'unicorn/consistent-assert': 'error',
        /**
         * @pg Built-in
         */
        'unicorn/new-for-builtins': 'error',
        'unicorn/no-console-spaces': 'error',
        'unicorn/no-instanceof-builtins': 'error',
        'unicorn/no-invalid-intl-options': 'error',
        'unicorn/no-new-buffer': 'error',
        'unicorn/no-typeof-undefined': 'error',
        'unicorn/no-unnecessary-global-this': 'error',
        'unicorn/no-unused-builtin-method-return': 'error',
        'unicorn/no-using-resource-escape': 'error',
        /**
         * @pg Class
         */
        'unicorn/no-accessor-recursion': 'error',
        'unicorn/no-incomplete-accessor-override': 'error',
        'unicorn/no-static-only-class': 'error',
        'unicorn/no-this-outside-of-class': 'error',
        'unicorn/no-useless-override': 'error',
        'unicorn/prefer-class-fields': 'error',
        /**
         * @pg Control Flow
         */
        'unicorn/no-accidental-bitwise-operator': 'error',
        'unicorn/no-chained-comparison': 'error',
        'unicorn/no-constant-zero-expression': 'error',
        'unicorn/no-double-comparison': 'error',
        'unicorn/no-duplicate-logical-operands': 'error',
        'unicorn/no-for-loop': 'error',
        'unicorn/no-impossible-length-comparison': 'error',
        'unicorn/no-lonely-if': 'error',
        'unicorn/no-misrefactored-assignment': 'error',
        'unicorn/no-unnecessary-boolean-comparison': 'error',
        'unicorn/no-unnecessary-nested-ternary': 'error',
        'unicorn/no-useless-boolean-cast': 'error',
        'unicorn/no-useless-coercion': 'error',
        'unicorn/no-useless-collection-argument': 'error',
        'unicorn/no-useless-continue': 'error',
        'unicorn/no-useless-else': 'error',
        'unicorn/prefer-block-statement-over-iife': 'error',
        'unicorn/prefer-combined-guards': 'error',
        'unicorn/switch-case-braces': ['error', 'avoid'],
        'unicorn/switch-case-break-position': 'error',
        /**
         * @pg Error
         */
        'unicorn/catch-error-name': [
          'error',
          {
            name: 'error',
            ignore: ['^_.'],
          },
        ],
        'unicorn/custom-error-definition': 'error',
        'unicorn/error-message': 'error',
        'unicorn/no-useless-error-capture-stack-trace': 'error',
        'unicorn/prefer-optional-catch-binding': 'error',
        'unicorn/prefer-type-error': 'error',
        'unicorn/throw-new-error': 'error',
        /**
         * @pg Promise
         */
        'unicorn/no-await-in-promise-methods': 'error',
        'unicorn/no-multiple-promise-resolver-calls': 'error',
        'unicorn/no-unnecessary-await': 'error',
        'unicorn/no-unsafe-promise-all-settled-values': 'error',
        'unicorn/prefer-then-catch': 'error',
        /**
         * @pg Function
         */
        'unicorn/prefer-prototype-methods': 'error',
        'unicorn/prefer-reflect-apply': 'error',
        /**
         * @pg Web APIs
         */
        'unicorn/no-blob-to-file': 'error',
        'unicorn/no-canvas-to-image': 'error',
        'unicorn/no-invalid-fetch-options': 'error',
        'unicorn/no-invalid-response-options': 'error',
        'unicorn/no-invalid-url-protocol-comparison': 'error',
        'unicorn/no-transition-all': 'error',
        'unicorn/no-unnecessary-fetch-options': 'error',
        'unicorn/no-url-in-search-params': 'error',
        'unicorn/prefer-abort-signal-any': 'error',
        'unicorn/prefer-abort-signal-timeout': 'error',
        'unicorn/prefer-keyboard-event-key': 'error',
        'unicorn/prefer-observer-apis': 'error',
        'unicorn/prefer-response-static-json': 'error',
        'unicorn/prefer-url-search-parameters': 'error',
        'unicorn/require-text-decoder-streaming': 'error',
        /**
         * @pg Number
         */
        'unicorn/no-zero-fractions': 'error',
        'unicorn/number-literal-case': [
          'error',
          {
            // compatibility with prettier
            hexadecimalValue: 'lowercase',
          },
        ],
        'unicorn/prefer-math-abs': 'error',
        'unicorn/prefer-math-min-max': 'error',
        'unicorn/prefer-math-trunc': 'error',
        'unicorn/prefer-modern-math-apis': 'error',
        'unicorn/prefer-negative-index': 'error',
        'unicorn/prefer-number-coercion': 'error',
        'unicorn/prefer-number-properties': 'error',
        /**
         * @pg BigInt
         */
        'unicorn/prefer-bigint-literals': 'error',
        /**
         * @pg RegExp
         */
        'unicorn/prefer-regexp-exec': 'error',
        'unicorn/prefer-regexp-test': 'error',
        /**
         * @pg Date
         */
        'unicorn/consistent-date-clone': 'error',
        'unicorn/no-invalid-temporal-arithmetic': 'error',
        'unicorn/prefer-date-now': 'error',
        'unicorn/prefer-temporal-conversion': 'error',
        /**
         * @pg String
         */
        'unicorn/consistent-template-literal-escape': 'error',
        'unicorn/escape-case': 'error',
        'unicorn/no-invalid-character-comparison': 'error',
        'unicorn/no-unnecessary-string-trim': 'error',
        'unicorn/no-unsafe-string-replacement': 'error',
        'unicorn/prefer-code-point': 'error',
        'unicorn/prefer-string-coercion': 'error',
        'unicorn/prefer-string-pad-start-end': 'error',
        'unicorn/prefer-string-repeat': 'error',
        'unicorn/prefer-string-slice': 'error',
        'unicorn/prefer-string-starts-ends-with': 'error',
        'unicorn/prefer-string-trim-start-end': 'error',
        'unicorn/prefer-unicode-code-point-escapes': 'error',
        /**
         * @pg DOM
         */
        'unicorn/better-dom-traversing': 'error',
        'unicorn/dom-node-dataset': 'error',
        'unicorn/no-incorrect-query-selector': 'error',
        'unicorn/no-invalid-boolean-attribute-value': 'error',
        'unicorn/no-invalid-dom-token': 'error',
        'unicorn/no-invalid-file-input-accept': 'error',
        'unicorn/no-invalid-remove-event-listener': 'error',
        'unicorn/no-invalid-style-set-property': 'error',
        'unicorn/no-late-current-target-access': 'error',
        'unicorn/no-prevent-default-in-passive-listener': 'error',
        'unicorn/prefer-add-event-listener': 'error',
        'unicorn/prefer-classlist-toggle': 'error',
        'unicorn/prefer-dom-node-append': 'error',
        'unicorn/prefer-dom-node-remove': 'error',
        'unicorn/prefer-dom-node-text-content': 'error',
        'unicorn/prefer-modern-dom-apis': 'error',
        'unicorn/prefer-named-character-references': 'error',
        'unicorn/prefer-query-selector': 'error',
        'unicorn/prefer-toggle-attribute': 'error',
        /**
         * @pg Array
         */
        'unicorn/no-array-callback-reference': 'off',
        /**
         * TODO: chrome 110, baseline 2023 required
         *
         * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toReversed#browser_compatibility
         */
        'unicorn/no-array-reverse': 'off',
        'unicorn/no-array-sort': 'off',
        'unicorn/no-array-fill-with-reference-type': 'error',
        'unicorn/no-array-from-fill': 'error',
        'unicorn/no-array-method-this-argument': 'error',
        'unicorn/no-boolean-sort-comparator': 'error',
        'unicorn/no-confusing-array-splice': 'error',
        'unicorn/no-confusing-array-with': 'error',
        'unicorn/no-duplicate-loops': 'error',
        'unicorn/no-new-array': 'error',
        'unicorn/no-unnecessary-array-flat-depth': 'error',
        'unicorn/no-unnecessary-array-splice-count': 'error',
        'unicorn/no-unnecessary-slice-end': 'error',
        'unicorn/prefer-array-find': 'error',
        'unicorn/prefer-array-flat-map': 'error',
        'unicorn/prefer-array-from-range': 'error',
        'unicorn/prefer-array-index-of': 'error',
        'unicorn/prefer-array-some': 'error',
        'unicorn/prefer-includes': 'error',
        'unicorn/prefer-includes-over-repeated-comparisons': 'error',
        'unicorn/prefer-single-array-predicate': 'error',
        'unicorn/prefer-single-call': 'error',
        'unicorn/require-array-join-separator': 'error',
        /**
         * @pg Iterator
         */
        'unicorn/no-async-iterator-callback': 'error',
        'unicorn/no-unused-iterator-helper': 'error',
        'unicorn/no-useless-iterator-to-array': 'error',
        /**
         * @pg Set
         */
        'unicorn/no-duplicate-set-values': 'error',
        'unicorn/no-useless-set-construction': 'error',
        'unicorn/prefer-set-has': 'error',
        'unicorn/prefer-set-size': 'error',
        /**
         * @pg Map
         */
        'unicorn/prefer-has-check': 'error',
        'unicorn/prefer-map-get': 'error',
        /**
         * @pg Object
         */
        'unicorn/consistent-conditional-object-spread': ['error', 'ternary'],
        'unicorn/consistent-existence-index-check': 'error',
        'unicorn/no-collection-bracket-access': 'error',
        'unicorn/no-invalid-property-descriptor': 'error',
        'unicorn/no-object-methods-with-collections': 'error',
        'unicorn/no-unsafe-property-key': 'error',
        'unicorn/prefer-object-from-entries': 'error',
        'unicorn/prefer-single-object-destructuring': 'error',
        'unicorn/require-spread-parentheses': 'error',
        /**
         * @pg Data
         */
        'unicorn/consistent-json-file-read': 'error',
        'unicorn/no-unsafe-buffer-conversion': 'error',
        'unicorn/no-unsafe-json-serialization': 'error',
        'unicorn/prefer-structured-clone': 'error',
        /**
         * @pg Module
         */
        'unicorn/no-exports-in-scripts': 'error',
        'unicorn/no-useless-re-export': 'error',
        'unicorn/prefer-import-meta-properties': 'error',
        'unicorn/prefer-node-protocol': 'error',
        'unicorn/require-module-attributes': 'error',
        'unicorn/require-module-specifiers': 'error',

        // Overrides rules
        ...options.overrides,
      },
    },
  ]
}
