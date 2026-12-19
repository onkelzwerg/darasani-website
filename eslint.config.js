import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// The rules of the darasani monorepo that apply to the website, taken along when it moved into a
// repository of its own.

// Focused or switched-off tests. A conditional skip with a reason, test.skip(<condition>,
// '<reason>') or it.skipIf(<condition>), stays allowed.
const RUNNER = '/^(it|test|describe|suite)$/';
const ON_RUNNER = `:matches([object.name=${RUNNER}], [object.object.name=${RUNNER}])`;
const CALLED_ON_RUNNER = `:matches([callee.object.name=${RUNNER}], [callee.object.object.name=${RUNNER}])`;
const TEST_MARKERS = [
  {
    selector: `MemberExpression[property.name=/^(only|todo)$/]${ON_RUNNER}`,
    message: 'No .only or .todo in tests.',
  },
  {
    selector:
      `CallExpression[callee.property.name=/^(skip|fixme)$/]${CALLED_ON_RUNNER}` +
      ":matches([arguments.length=0], [arguments.length=1], [arguments.0.type='Literal'], [arguments.0.type='TemplateLiteral'])",
    message: "No unconditional skip or fixme: test.skip(<condition>, '<reason>').",
  },
  {
    selector: `MemberExpression > MemberExpression.object[property.name=/^(skip|fixme)$/]${ON_RUNNER}`,
    message: 'No skipped tests.',
  },
  {
    selector: 'CallExpression[callee.name=/^(xit|xtest|xdescribe|fit|fdescribe)$/]',
    message: 'No focused or skipped tests.',
  },
];

// An exception needs a reason after --.
const DISABLE_COMMENT = /^\s*eslint-disable(-next-line|-line)?(\s|$)/;
const website = {
  rules: {
    'disable-needs-reason': {
      meta: { type: 'problem', schema: [] },
      create(context) {
        return {
          Program() {
            for (const comment of context.sourceCode.getAllComments()) {
              if (!DISABLE_COMMENT.test(comment.value)) continue;
              if (/\s--\s+\S/.test(comment.value)) continue;
              context.report({
                loc: comment.loc,
                message: 'An eslint-disable needs a reason: add -- <reason> after the rule names.',
              });
            }
          },
        };
      },
    },
  },
};

export default tseslint.config(
  {
    plugins: { website },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: { 'website/disable-needs-reason': 'error' },
  },
  {
    // Also the dist/ and .astro/ of the fixture builds under test/fixtures/.
    ignores: [
      '**/dist/**',
      '**/coverage/**',
      '**/.astro/**',
      '**/playwright-report/**',
      '**/test-results/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.node },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { disallowTypeAnnotations: false, fixStyle: 'inline-type-imports' },
      ],
    },
  },
  {
    // Scripts that run in the browser.
    files: ['src/scripts/**/*.ts'],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
  {
    files: ['test/**/*.ts', 'e2e/**/*.ts'],
    rules: {
      'no-restricted-syntax': ['error', ...TEST_MARKERS],
    },
  },
);
