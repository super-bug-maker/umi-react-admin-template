## 1. 项目代码开发规范
必须严格遵守以下规范：
  - 所有代码必须符合 TypeScript 规范；
  - 所有组件必须使用函数式组件；
  - 尽量使用async/await 处理异步操作；
  - 优先使用 ES6+ 语法：const/let 替代 var（禁止用 var，避免变量提升和作用域问题）；
  - 箭头函数简化单行逻辑（() => value），但复杂逻辑仍用普通函数；
  - 解构赋值简化对象 / 数组取值（const { name } = user 替代 const name = user.name）；
  - 禁止使用已废弃 / 非标准语法（如 with、arguments.callee）；
  - 变量 / 函数：小驼峰（userName、handleClick）；
  - 常量：全大写 + 下划线（MAX_SIZE、API_BASE_URL）；
  - 一个函数只做一件事（函数行数控制在 50 行内）；
  - 避免嵌套过深（if/for 嵌套不超过 3 层，超过则拆分函数）；
  - 优先用提前 return 简化逻辑（避免 else 嵌套）；
  - 组件中的方法必须使用useMemoizedFn来记忆化，避免重复创建函数导致性能问题；

## 2. 工具库使用规范
  * **lodash-es 工具函数**: 优先使用 `lodash-es` 里的工具函数来做计算以及判断等操作（例如：判断是否为空数组使用 `isEmpty()`，判断是否为对象使用 `isObject()`，数组去重使用 `uniq()` 等）。避免手写重复的工具函数，优先使用 lodash-es 提供的成熟实现。
  * **ahooks Hook 使用**: 
    * 调用接口时优先使用 `ahooks` 里的 `useRequest` Hook 来实现异步请求。
    * `useMemo`、`useState`、`useCallback` 等 React Hook 优先使用 ahooks 里的对应 Hook 代替：
      * `useState` → `useSafeState`（提供更安全的状态管理）
      * `useCallback` → `useMemoizedFn`（性能更好的回调函数记忆化）
      * `useMemo` → `useCreation`（更高效的创建函数，适用于创建复杂对象）