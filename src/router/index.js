import Vue from 'vue'
import VueRouter from 'vue-router'

import Home from '@/views/layout/home'
import Category from '@/views/layout/category'
import Cart from '@/views/layout/cart'
import User from '@/views/layout/user'

import store from '@/store'

const Layout = () => import('@/views/layout')
const Login = () => import('@/views/login')
const SearchList = () => import('@/views/search/list')
const Search = () => import('@/views/search')
const ProDetail = () => import('@/views/proDetail')
const Pay = () => import('@/views/pay')
const MyOrder = () => import('@/views/myOrder')

Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    {
      path: '/',
      component: Layout,
      redirect: '/home',
      children: [
        { path: '/home', component: Home },
        { path: '/category', component: Category },
        { path: '/cart', component: Cart },
        { path: '/user', component: User }
      ]
    },
    {
      path: '/login',
      component: Login
    },
    {
      path: '/searchlist',
      component: SearchList
    },
    {
      path: '/search',
      component: Search
    },
    // 动态路由传参，确认将来是哪一个商品详情页
    {
      path: '/proDetail/:id',
      component: ProDetail
    },
    {
      path: '/pay',
      component: Pay
    },
    {
      path: '/myOrder',
      component: MyOrder
    }

  ]
})

// 所有的路由在真正访问到之前（解析渲染对应组件页面之前），都要经过全局前置导航守卫
// 只有全局前置导航守卫放行了，才会到达对应的页面

// 全局前置导航守卫
// to:   到哪里去，到哪里的完整路由信息对象（路径，参数）
// from: 从哪里来，从哪里的完整路由信息对象（路径，参数）
// next(): 是否放行
// (1) next(): 直接放行
// (2) next(路径): 直接拦截，拦截到next里面配置的路径

// 定义一个数组，专门存储权限页面的路径
const authUrls = ['/pay', '/myOrder']

router.beforeEach((to, from, next) => {
  // console.log(to, from, next)
  if (!authUrls.includes(to.path)) {
    // 非权限页面，直接放行
    next()
    return
  }

  const token = store.getters.token
  if (token) {
    next()
  } else {
    next('/login')
  }
})

export default router
