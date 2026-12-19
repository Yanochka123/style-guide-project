const rules = {
  'constructor-super': 'error',
  'no-dupe-keys': 'error',
  'no-duplicate-case': 'error',
  'no-func-assign': 'error',
  'no-unreachable': 'error',
  'valid-typeof': 'error',
}

export default [
  {
    files: ['client/**/*.{js,jsx}'],
    languageOptions: { sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } },
    rules,
  },
  { files: ['server/**/*.js'], languageOptions: { sourceType: 'commonjs' }, rules },
]
