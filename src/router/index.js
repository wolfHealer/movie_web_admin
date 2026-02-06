import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores'

//createRouter 创建路由实例
//配置history模式
//1.history 模式：createWebHistory 地址栏不带# 
//2.hash 模式：createWebHashHistory 地址栏带# 
// vite中的环境变量 import.meta.env.BASE_URL 就是vite.config.js 中的base 配置项

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login',component: () => import('@/views/login/LoginPage.vue')},//登陆页
      { path: '/',
        component: () => import('@/views/layout/LayoutContainer.vue'),//
        redirect: '/article/manage',
        children:[
          { path: '/article/manage',component: () => import('@/views/article/ArticleManage.vue')},//文章管理页
          { path: '/article/channel',component: () => import('@/views/article/ArticleChannel.vue')},//文章频道
          { path: '/user/profile',component: () => import('@/views/user/UserProfile.vue')},//个人详情
          { path: '/user/avatar',component: () => import('@/views/user/UserAvatar.vue')},//更换头像
          { path: '/user/password',component: () => import('@/views/user/UserPassword.vue')},//修改密码
        ]
      }

  ],
})


// 登陆访问拦截=》默认是直接放行的
// 根据返回值决定是放行还是拦截
// 返回值
// 1.undefined /true 直接放行
// 2.false 拦回from的地址页面
// 3.具体路径 或 路径对象 拦截到对应地址
// '/login' {name:'login'}

router.beforeEach((to) =>{
// 如果没有token,且访问的是非登陆页，拦截到登陆，其他情况正常放行
 const userStore = useUserStore()
 if (!userStore.token && to.path !== '/login'){
    return '/login'
 }
})
export default router
