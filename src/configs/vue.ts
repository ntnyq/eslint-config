import { mergeProcessors } from 'eslint-merge-processors'
import {
  parserTypeScript,
  parserVue,
  pluginTypeScript,
  pluginVue,
  pluginVuePerfectionist,
  processorVueBlocks,
} from '../eslint'
import { GLOB_PINIA_STORE, GLOB_VUE, GLOB_VUE_COMPOSABLES } from '../globs'
import { hasAutoImport, resolveSubOptions } from '../utils'
import type { VuePerfectionistSettings } from 'eslint-plugin-vue-perfectionist'
import type { Options as VueBlocksOptions } from 'eslint-processor-vue-blocks'
import type {
  ESLintProcessor,
  OptionsFiles,
  OptionsFormatter,
  OptionsOverrides,
  OptionsShareable,
  TypedConfigItem,
} from '../types'

/**
 * Options for a Vue config branch
 */
export type VuePerfectionistOptions = OptionsFiles &
  OptionsOverrides &
  VuePerfectionistSettings

/**
 * Options type of {@link configVue}
 */
export type ConfigVueOptions = OptionsFiles &
  OptionsOverrides &
  OptionsShareable &
  OptionsFormatter & {
    /**
     * Configure vue-perfectionist plugin rules
     * @default false
     */
    vuePerfectionist?: boolean | VuePerfectionistOptions

    /**
     * Create virtual files for Vue SFC blocks to enable linting.
     *
     * @see https://github.com/antfu/eslint-processor-vue-blocks
     *
     * @default true
     */
    sfcBlocks?: boolean | VueBlocksOptions
  }

const sharedRules: TypedConfigItem['rules'] = {
  ...pluginVue.configs.base.rules,
  ...pluginVue.configs.essential.rules,
  ...pluginVue.configs['strongly-recommended'].rules,
  ...pluginVue.configs.recommended.rules,
}

const disabledRules: TypedConfigItem['rules'] = {
  'vue/multi-word-component-names': 'off',
  'vue/no-literals-in-template': 'off',
  'vue/no-setup-props-reactivity-loss': 'off',
  'vue/no-v-html': 'off',
  'vue/no-v-text-v-html-on-component': 'off',
  'vue/require-default-prop': 'off',
  'vue/require-prop-types': 'off',
}

const extensionRules: TypedConfigItem['rules'] = {
  'vue/array-bracket-spacing': ['error', 'never'],
  'vue/arrow-spacing': ['error', { after: true, before: true }],
  'vue/block-spacing': ['error', 'always'],
  'vue/brace-style': ['error', 'stroustrup', { allowSingleLine: true }],
  'vue/comma-dangle': ['error', 'always-multiline'],
  'vue/comma-spacing': ['error', { after: true, before: false }],
  'vue/comma-style': ['error', 'last'],
  'vue/dot-location': ['error', 'property'],
  'vue/dot-notation': ['error', { allowKeywords: true }],
  'vue/eqeqeq': ['error', 'smart'],
  'vue/key-spacing': ['error', { afterColon: true, beforeColon: false }],
  'vue/keyword-spacing': ['error', { after: true, before: true }],
  'vue/no-constant-condition': 'error',
  'vue/no-empty-pattern': 'error',
  'vue/no-extra-parens': ['error', 'functions'],
  'vue/no-loss-of-precision': 'error',
  'vue/no-negated-condition': 'error',
  'vue/no-restricted-syntax': [
    'error',
    'DebuggerStatement',
    'LabeledStatement',
    'WithStatement',
  ],
  'vue/no-sparse-arrays': 'error',
  'vue/object-curly-newline': [
    'error',
    {
      consistent: true,
      multiline: true,
    },
  ],
  'vue/object-curly-spacing': ['error', 'always'],
  'vue/object-property-newline': [
    'error',
    {
      allowMultiplePropertiesPerLine: true,
    },
  ],
  'vue/object-shorthand': [
    'error',
    'always',
    {
      avoidQuotes: true,
      ignoreConstructors: false,
    },
  ],
  'vue/operator-linebreak': ['error', 'before'],
  'vue/prefer-template': 'error',
  'vue/quote-props': ['error', 'consistent-as-needed'],
  'vue/space-in-parens': ['error', 'never'],
  'vue/space-infix-ops': 'error',
  'vue/space-unary-ops': [
    'error',
    {
      nonwords: false,
      words: true,
    },
  ],
  'vue/template-curly-spacing': 'error',
}

const unCategorizedRules: TypedConfigItem['rules'] = {
  'vue/block-order': [
    'error',
    {
      order: ['script', 'template', 'style'],
    },
  ],
  'vue/block-tag-newline': [
    'error',
    {
      multiline: 'always',
      singleline: 'always',
    },
  ],
  'vue/component-api-style': ['error', ['script-setup', 'composition']],
  'vue/component-name-in-template-casing': [
    'error',
    'PascalCase',
    {
      ignores: ['slot', 'component'],
      // Force auto-import components to be PascalCase
      registeredComponentsOnly: false,
    },
  ],
  'vue/component-options-name-casing': ['error', 'PascalCase'],
  'vue/custom-event-name-casing': ['error', 'camelCase'],
  'vue/define-emits-declaration': ['error', 'type-literal'],
  'vue/define-macros-order': [
    'error',
    {
      defineExposeLast: true,
      order: [
        'defineProps',
        'defineEmits',
        'defineOptions',
        'defineSlots',
        'defineModel',
      ],
    },
  ],
  'vue/define-props-declaration': ['error', 'type-based'],
  'vue/define-props-destructuring': [
    'error',
    {
      destructure: 'never',
    },
  ],
  'vue/enforce-style-attribute': [
    'error',
    {
      allow: ['scoped', 'plain'],
    },
  ],
  'vue/html-button-has-type': [
    'error',
    {
      button: true,
      reset: true,
      submit: true,
    },
  ],
  'vue/html-comment-content-newline': [
    'error',
    {
      multiline: 'always',
      singleline: 'ignore',
    },
    {
      exceptions: ['*'],
    },
  ],
  'vue/html-comment-content-spacing': [
    'error',
    'always',
    {
      exceptions: ['-'],
    },
  ],
  'vue/html-comment-indent': ['error', 2],
  'vue/next-tick-style': ['error', 'promise'],
  'vue/no-deprecated-delete-set': 'error',
  'vue/no-deprecated-html-elements': 'error',
  'vue/no-deprecated-model-definition': [
    'error',
    {
      allowVue3Compat: true,
    },
  ],
  'vue/no-dollar-el': 'error',
  'vue/no-duplicate-attr-inheritance': [
    'error',
    {
      checkMultiRootNodes: true,
    },
  ],
  'vue/no-duplicate-class-names': 'error',
  'vue/no-empty-component-block': 'error',
  'vue/no-irregular-whitespace': 'error',
  'vue/no-multiple-objects-in-class': 'error',
  'vue/no-negated-v-if-condition': 'error',
  'vue/no-ref-object-reactivity-loss': 'error',
  'vue/no-required-prop-with-default': [
    'error',
    {
      autofix: true,
    },
  ],
  'vue/no-restricted-v-bind': ['error', '/^v-/'],
  'vue/no-static-inline-styles': [
    'error',
    {
      allowBinding: true,
    },
  ],
  'vue/no-unused-emit-declarations': 'error',
  'vue/no-use-v-else-with-v-for': 'error',
  'vue/no-useless-v-bind': 'error',
  'vue/no-v-text': 'error',
  'vue/padding-line-between-blocks': 'error',
  'vue/prefer-define-options': 'error',
  'vue/prefer-prop-type-boolean-first': 'error',
  'vue/prefer-separate-static-class': 'error',
  'vue/prefer-true-attribute-shorthand': ['error', 'always'],
  'vue/prefer-use-template-ref': 'error',
  'vue/require-macro-variable-name': [
    'error',
    {
      defineEmits: 'emit',
      defineProps: 'props',
      defineSlots: 'slots',
      useAttrs: 'attrs',
      useSlots: 'slots',
    },
  ],
  'vue/require-typed-object-prop': 'error',
  'vue/slot-name-casing': ['error', 'kebab-case'],
  'vue/v-for-delimiter-style': ['error', 'in'],
  'vue/valid-define-options': 'error',
}

/**
 * Config for vue files
 *
 * @see {@link https://github.com/vuejs/eslint-plugin-vue}
 *
 * @param options - {@link ConfigVueOptions}
 * @returns ESLint configs
 */
export const configVue = (
  options: ConfigVueOptions = {},
): TypedConfigItem[] => {
  const {
    files = [GLOB_VUE],
    ecmaVersion = 'latest',
    extraFileExtensions = [],
    typescript = false,
    vuePerfectionist: enableVuePerfectionist = false,
  } = options
  const vuePerfectionistOptions = resolveSubOptions(options, 'vuePerfectionist')
  const enableAutoImport = vuePerfectionistOptions.autoImport ?? hasAutoImport()
  const enableVueuseFunctions = vuePerfectionistOptions.vueuse ?? false

  const sfcBlocks: false | VueBlocksOptions =
    options.sfcBlocks === true ? {} : (options.sfcBlocks ?? {})

  function getVueProcessor(): ESLintProcessor {
    const processorVueSFC = pluginVue.processors['.vue'] as ESLintProcessor

    if (!sfcBlocks) {
      return processorVueSFC
    }

    return mergeProcessors([
      processorVueSFC,
      processorVueBlocks({
        ...sfcBlocks,
        blocks: {
          styles: true,
          ...sfcBlocks.blocks,
        },
      }),
    ])
  }

  const configs: TypedConfigItem[] = [
    {
      name: 'ntnyq/vue/setup',
      plugins: {
        ...(typescript
          ? {
              '@typescript-eslint': pluginTypeScript,
            }
          : {}),
        vue: pluginVue,
      },
    },

    {
      name: 'ntnyq/vue/rules',
      files,
      processor: getVueProcessor(),
      languageOptions: {
        parser: parserVue,
        parserOptions: {
          ecmaVersion,
          extraFileExtensions,
          sourceType: 'module',
          ecmaFeatures: {
            jsx: true,
          },
          ...(typescript
            ? {
                parser: parserTypeScript,
              }
            : {}),
        },
      },
      rules: {
        ...sharedRules,

        'vue/attributes-order': [
          'error',
          {
            alphabetical: false,
            order: [
              'EVENTS', // `@click="functionCall"`, `v-on="event"`
              'TWO_WAY_BINDING', // `v-model`
              'OTHER_DIRECTIVES', // `v-custom-directive`
              'LIST_RENDERING', // `v-for item in items`
              'CONDITIONALS', //  `v-if`, `v-show`, `v-cloak`
              'CONTENT', // `v-text`, `v-html`
              'SLOT', // `v-slot`, `slot`
              'UNIQUE', // `ref`, `key`
              'DEFINITION', // `is`, `v-is`
              'ATTR_DYNAMIC', // `v-bind:prop="foo"`, `:prop="foo"`
              // `OTHER_ATTR`, // `custom-prop="foo"`, `:prop="foo"`, `disabled`
              'RENDER_MODIFIERS', // `v-once`, `v-pre`
              'GLOBAL', // `id`
              'ATTR_STATIC', // `prop="foo", `static attributes
              'ATTR_SHORTHAND_BOOL', // `disabled`, prop shorthand
            ],
          },
        ],
        'vue/html-self-closing': [
          'error',
          {
            math: 'always',
            svg: 'always',
            html: {
              component: 'always',
              normal: 'always',
              void: 'always',
            },
          },
        ],
        'vue/max-attributes-per-line': [
          'error',
          {
            multiline: 1,
            singleline: 1,
          },
        ],
        'vue/no-content-outside-block': 'error',
        'vue/no-define-model-default': 'error',
        'vue/no-props-shadow': 'error',
        'vue/order-in-components': [
          'error',
          {
            order: [
              'el',
              'name',
              'key',
              'parent',
              'functional',
              ['provide', 'inject'],
              ['delimiters', 'comments'],
              ['components', 'directives', 'filters'],
              'extends',
              'mixins',
              'layout',
              'middleware',
              'validate',
              'scrollToTop',
              'transition',
              'loading',
              'inheritAttrs',
              'model',
              ['props', 'propsData'],
              'slots',
              'expose',
              'emits',
              'setup',
              'asyncData',
              'computed',
              'data',
              'fetch',
              'head',
              'methods',
              ['template', 'render'],
              'watch',
              'watchQuery',
              'LIFECYCLE_HOOKS',
              'renderError',
              'ROUTER_GUARDS',
            ],
          },
        ],
        'vue/prop-name-casing': ['error', 'camelCase'],
        'vue/this-in-template': ['error', 'never'],
        'vue/v-bind-style': [
          'error',
          'shorthand',
          {
            sameNameShorthand: 'always',
          },
        ],
        ...extensionRules,
        ...unCategorizedRules,

        // Keep disabled rules at the end for easy overriding
        ...disabledRules,

        // Disable formatting rules if using a formatter
        ...(options.usingFormatter
          ? {
              'vue/array-bracket-newline': 'off',
              'vue/array-bracket-spacing': 'off',
              'vue/array-element-newline': 'off',
              'vue/arrow-spacing': 'off',
              'vue/block-spacing': 'off',
              'vue/block-tag-newline': 'off',
              'vue/brace-style': 'off',
              'vue/comma-dangle': 'off',
              'vue/comma-spacing': 'off',
              'vue/comma-style': 'off',
              'vue/dot-location': 'off',
              'vue/func-call-spacing': 'off',
              'vue/html-closing-bracket-newline': 'off',
              'vue/html-closing-bracket-spacing': 'off',
              'vue/html-end-tags': 'off',
              'vue/html-indent': 'off',
              'vue/html-quotes': 'off',
              'vue/key-spacing': 'off',
              'vue/keyword-spacing': 'off',
              'vue/max-attributes-per-line': 'off',
              'vue/multiline-html-element-content-newline': 'off',
              'vue/multiline-ternary': 'off',
              'vue/mustache-interpolation-spacing': 'off',
              'vue/no-extra-parens': 'off',
              'vue/no-multi-spaces': 'off',
              'vue/no-spaces-around-equal-signs-in-attribute': 'off',
              'vue/object-curly-newline': 'off',
              'vue/object-curly-spacing': 'off',
              'vue/object-property-newline': 'off',
              'vue/operator-linebreak': 'off',
              'vue/quote-props': 'off',
              'vue/script-indent': 'off',
              'vue/singleline-html-element-content-newline': 'off',
              'vue/space-in-parens': 'off',
              'vue/space-infix-ops': 'off',
              'vue/space-unary-ops': 'off',
              'vue/template-curly-spacing': 'off',
            }
          : {}),

        // Overrides rules
        ...options.overrides,
      },
    },
  ]

  if (enableVuePerfectionist) {
    configs.push({
      name: 'ntnyq/vue/vue-perfectionist',
      files: vuePerfectionistOptions.files ?? [
        GLOB_VUE,
        GLOB_PINIA_STORE,
        ...GLOB_VUE_COMPOSABLES,
      ],
      plugins: {
        'vue-perfectionist': pluginVuePerfectionist,
      },
      settings: {
        'vue-perfectionist': {
          autoImport: enableAutoImport,
          vueuse: enableVueuseFunctions,
        },
      },
      rules: {
        'vue-perfectionist/prefer-define-model': 'warn',
        'vue-perfectionist/callback-style': 'error',
        'vue-perfectionist/consistent-template-ref-name': 'error',
        'vue-perfectionist/define-macros-newline': 'error',
        'vue-perfectionist/no-complex-template-expression': 'error',
        'vue-perfectionist/no-complex-v-for-source': 'error',
        'vue-perfectionist/prefer-ref-pattern': 'error',
        'vue-perfectionist/prefer-simple-event-handler': [
          'error',
          {
            allowConditional: true,
            allowInlineFunctions: false,
            allowLogical: true,
          },
        ],
        'vue-perfectionist/prefer-watch-effect-alias': 'error',
        'vue-perfectionist/require-composable-return-bindings': 'error',
        'vue-perfectionist/sort-script-setup': [
          'error',
          {
            newlinesBetween: 1,
            // Keep macro groups aligned with vue/define-macros-order.
            groups: [
              ['interface', 'type'],
              'define-props',
              'define-emits',
              'define-options',
              'define-slots',
              'define-model',
              'constant',
              'inject',
              'composable',
              'template-ref',
              ['ref', 'reactive'],
              'computed',
              'variable',
              ['enum', 'class'],
              'function',
              'watch',
              'lifecycle-hook',
              'provide',
              'define-expose',
            ],
          },
        ],

        // Overrides rules
        ...vuePerfectionistOptions.overrides,
      },
    })
  }

  return configs
}
