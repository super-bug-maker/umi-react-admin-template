module.exports = {
  extends: [require.resolve('@umijs/lint/dist/config/eslint')],
  globals: {
    page: true,
    REACT_APP_ENV: true,
  },
  rules: {
    // 强制使用两个空格缩进
    indent: ['error', 2, { SwitchCase: 1 }],
    // 强制使用单引号
    quotes: ['error', 'single'],
    // 强制语句末尾使用分号
    semi: ['error', 'always'],
    // 强制使用 === 和 !==
    eqeqeq: ['error', 'always'],
    // 禁止使用 var
    'no-var': 'error',
    // 优先使用 const
    'prefer-const': 'error',
    // 箭头函数体周围使用大括号
    'arrow-body-style': 'off',
    // 优先使用箭头函数作为回调
    'prefer-arrow-callback': 'error',
    // 对象字面量简写语法
    'object-shorthand': 'error',
    // 禁止未使用的变量
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    // 禁止使用 any 类型
    '@typescript-eslint/no-explicit-any': 'warn',
    // React 组件强制使用函数组件
    'react/function-component-definition': [
      'error',
      {
        namedComponents: 'function-declaration',
        unnamedComponents: 'arrow-function',
      },
    ],
  },
};
