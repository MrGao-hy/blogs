module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    'eslint:recommended',
    'plugin:vue/vue3-recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended'
  ],
  parser: 'vue-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: ['vue', '@typescript-eslint', 'import'],
  rules: {
    // 关闭 any 警告（可根据团队严格程度开启）
    '@typescript-eslint/no-explicit-any': 'off',
    // 禁止未使用变量
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    // 分号关闭
    semi: ['error', 'never'],
    // 单引号
    quotes: ['error', 'single'],
    // vue 多属性换行
    'vue/multi-word-component-names': 'off',
    // 格式化交给 prettier
    'prettier/prettier': 'warn',
    // 导入排序
    'import/order': [
      'warn',
      {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
        'newlines-between': 'always'
      }
    ]
  }
}