# movie_web_admin

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd) 
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Compile and Minify for Production

```sh
pnpm build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```

### 项目运行
pnpm dev 

### 只有登陆页可以在未授权的时候访问，其他所有页面都需要先登陆再访问


### 页面整体路由设计
登陆 一级路由
架子 一级路由
文章分类 二级路由
文章管理 二级路由
基本资料 二级路由
更换头像 二级路由
重置密码 二级路由



| path| 文件 | 功能 |组件名| 路由级别|
| ----- | ----- | ----- |----- |----- |
| /login | views/login/LoginPage.vue | 登陆&注册 |LoginPage |一级路由 |
| / | views/layout/LayoutContainer.vue | 布局架子 |LayoutContainer |一级路由 |
| -/ article/manage| views/article/ArticleManage.vue | 文章管理 |ArticleManage |二级路由 |
| -/ article/channel| views/article/ArticleChannel.vue | 频道管理 |ArticleChannel |二级路由 |
| -/user/profile | views/user/UserProfile.vue | 个人详情 |UserProfile |二级路由 |
| -/user/avatar | views/user/UserAvatar.vue | 更换头像 |UserAvatar |二级路由 |
| -/user/password | views/user/UserPassword.vue | 重置密码 |UserPassword |二级路由 |


组件的样式冲突 scoped
默认情况：写在组件中的样式回 全局生效 -》 因此很容易造成多个组件之间的样式冲突
1. 全局样式：默认组件中的样式会作用到全局
2. 局部样式：可以给组件加上scoped属性，可以让样式只作用于当前组件

scoped 原理
1. 当前组件内标签都被添加data-v-hash的属性
2. css选择器都会被添加[data-v-hash值]的属性选择器
最终效果：必须是当前组件的元素，才会有这个自定义属性，才会被这个样式作用到


data是一个函数
一个组件的data选项必须是一个函数-》保证每个组件实例，维护独立的一份数据对象
每次创建新的组件实例，都会新执行一次data函数，得到一个新对象
data(){
  return{
    count:100
  }
}

组件通信：即组件于组件之间的数据传递
1.两种组件关系分类和 对应的组件通信方案
父子关系-> props & $emit
非父子关系-> provide&inject 或 eventbus
通信方案 -> vuex
2.父子通信方案的核心流程
父传子props:
(1) 父中给子添加属性传值 （2）子props 接收 （3）使用
子传父：
(1)子$emit 发送消息 （2）父中给子添加消息监听 （3）父中实现处理函数

props校验
为组件的prop制定验证要求，不符合要求，控制台就会有错误提示
语法：（1）类型校验（2）非空校验 （3）默认值 （4）自定义校验
props:{
  校验的属性名：类型。 //Number String Boolean
}

props:{
  校验的属性名：{
    type:类型,//Number String Boolean
    required:true, //是否必填
    default:默认值, //默认值
    validator(value){
      //自定义校验逻辑
      return 是否通过校验
    }
  }
}

prop & data、单向数据流
共同点：都可以给组件提供数据
区别：
 data的数据是自己的->随便改
 prop的数据是外部的->不能直接改，要遵循 单向数据流

单向数据流：父级prop的数据更新，会向下流动，影响子组件，这个数据流动是单向的

插槽：当组件内某一部分结构不确定，想要自定义怎么办？用插槽slot占位封装
使用：
插槽使用的基本步骤：1.先在组件内用slot占位 2.使用组件时，传入具体标签内容插入
如何给插槽设置默认显示内容？在slot标签内写好后备内容
什么时候插槽后备内容会显示？当使用组件并未给我们传入具体标签或内容时
组件内有多处不确定的结构，怎么办？
  具名插槽：（1）slot占位，给name属性起名字来区分 （2）template配合 v-slot:插槽名分发内容
v-slot:插槽名可以简化成   #插槽名
作用域插槽的作用是什么？可以给插槽绑定数据，供将来使用组件时使用
作用域插槽使用步骤？
  （1）给slot标签，以添加属性的方式传值
  （2）所有属性都会被收集到一个对象中
  （3）tempalte中，通过 #插槽名=“obj”接收

标签的什么属性加:
核心判断：属性值是「动态的（变量 / 表达式）」→ 加 :；是「静态字符串」→ 不加 :；
关键提醒：布尔值、数字类型的属性值，必须加 : 才能解析成对应类型，否则会变成字符串导致失效；
简化记忆：只要属性值里有 {{}}、变量名、+/? 等 JS 符号，就加 :；纯文本直接写，不加 :