module.exports = {
  extends: [
    require.resolve('@umijs/lint/dist/config/stylelint'), 
    'tailwindcss', // 引入 Tailwind 的 Stylelint 配置
  ],
  rules: {
    // 允许空源
    'no-empty-source': null,
    // 颜色值使用小写
    'color-hex-case': 'lower',
    // 长度为0时不带单位
    'length-zero-no-unit': true,
    // 字体族名称缺少通用族关键字
    'font-family-no-missing-generic-family-keyword': null,
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['tailwind', 'layer', 'apply'] // 忽略 Tailwind 相关指令
      }
    ]
  },
};
