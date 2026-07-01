import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/views/layout'
import Login from '@/views/login'
import SearchList from '@/views/search/list'
import Search from '@/views/search'
import ProDetail from '@/views/proDetail'
import Pay from '@/views/pay'
import MyOrder from '@/views/myOrder'

Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    {
      path: '/',
      component: Layout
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

export default router
