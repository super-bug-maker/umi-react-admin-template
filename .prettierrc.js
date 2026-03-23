module.exports = {
  // 单行代码字符数限制
  printWidth: 100,
  // tab宽度为2空格
  tabWidth: 2,
  // 不使用tab缩进，使用空格
  useTabs: false,
  // 句末使用分号
  semi: true,
  // 使用单引号
  singleQuote: true,
  // 对象属性添加逗号
  trailingComma: 'all',
  // 对象大括号内保留空格
  bracketSpacing: true,
  // 箭头函数参数尽可能省略括号
  arrowParens: 'avoid',
  // 行尾换行符
  endOfLine: 'auto',
  // 覆盖默认配置
  overrides: [
    {
      files: '.prettierrc',
      options: { parser: 'json' },
    },
  ],
};
