import { FlatCompat } from '@eslint/eslintrc'
import importPlugin from 'eslint-plugin-import'

const compat = new FlatCompat()

export default [
  ...compat.extends(),
  {
    plugins: {
      import: importPlugin
    },
    rules: {
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'never',
          alphabetize: { order: 'asc', caseInsensitive: true }
        }
      ]
    }
  },
]
