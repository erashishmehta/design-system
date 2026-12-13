import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import boundaries from 'eslint-plugin-boundaries';
import globals from 'globals';

export default [
  {
    ignores: ['dist/**', 'storybook-static/**']
  },
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true }
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest
      }
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      boundaries
    },
    settings: {
      'boundaries/elements': [
        { type: 'atom', pattern: 'src/atoms/**' },
        { type: 'molecule', pattern: 'src/molecules/**' },
        { type: 'organism', pattern: 'src/organisms/**' },
        { type: 'shared', pattern: 'src/theme/**' },
        { type: 'shared', pattern: 'src/providers/**' }
      ]
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'func-style': ['error', 'expression', { allowArrowFunctions: true }],
      'boundaries/dependencies': [
        'error',
        {
          default: 'allow',
          policies: [
            {
              from: { element: { type: 'atom' } },
              disallow: { to: { element: { types: ['molecule', 'organism'] } } }
            },
            {
              from: { element: { type: 'molecule' } },
              disallow: { to: { element: { type: 'organism' } } }
            },
            {
              from: { element: { type: 'shared' } },
              disallow: {
                to: { element: { types: ['atom', 'molecule', 'organism'] } }
              }
            }
          ]
        }
      ]
    }
  }
];
