# 问题&收获

### 1.Vant 组件库

**Vant** 是由有赞前端团队开源的**轻量、可靠的移动端 Vue 组件库**，自2017年发布以来，已成为国内移动端 H5 开发的主流选择之一。

vant2: [Vant 2 - 轻量、可靠的移动端组件库](https://vant-ui.github.io/vant/v2/#/zh-CN)

#### 安装

```bash
#vue3 项目安装最新版vant
npm i vant -S

#vue2 项目安装vant2
npm i vant@latest-v2 -S
```

#### 按需引入

```bash
# 安装插件
npm i babel-plugin-import -D
```

```javascript
// 在 babel.config.js 中配置
module.exports = {
  plugins: [
    ['import', {
      libraryName: 'vant',
      libraryDirectory: 'es',
      style: true
    }, 'vant']
  ]
}
```

```javascript
// 创建utils/vant-ui.js
import Vue from 'vue'
import { Button, Toast } from 'vant'

Vue.use(Button)
Vue.use(Toast)
```

```javascript
// 在main.js顶层导入
import '@/utils/vant-ui'
```

#### 使用

```vue
<!-- 通常是作为<van-xxx><van-xxx/>标签进行使用 -->
<template>
  <div id="app">
    <div class="box"></div>
    <van-button type="primary">主要按钮</van-button>
    <van-button type="info">信息按钮</van-button>
    <van-button type="default">默认按钮</van-button>
    <van-rate v-model="value" />
    <router-view/>
  </div>
</template>
```

------



### 2.postcss适配

Vant 默认使用 `px` 作为样式单位，如果需要使用 `viewport` 单位 (vw, vh, vmin, vmax)，推荐使用 [postcss-px-to-viewport](https://github.com/evrone/postcss-px-to-viewport) 进行转换。

[postcss-px-to-viewport](https://github.com/evrone/postcss-px-to-viewport) 是一款 PostCSS 插件，用于将 px 单位转化为 vw/vh 单位。

#### 下载

```bash
npm i postcss-px-to-viewport@1.1.1
```

#### 配置

创建postcss.config.js

```javascript
module.exports = {
  plugins: {
    'postcss-px-to-viewport': {
      // vw适配的标准屏的宽度
      viewportWidth: 375
    }
  }
}
```

------



### 3.VueRouter

#### 背景

**单页应用程序: SPA** - Single Page Application

单页面应用(SPA): 所有功能在 **一个html页面** 上实现

![image-20260710153637899](C:\Users\19372\AppData\Roaming\Typora\typora-user-images\image-20260710153637899.png)

而Vue Router 是 [Vue.js](https://cn.vuejs.org/) 的官方路由。它与 Vue.js 核心深度集成，让用 Vue.js 构建单页应用变得轻而易举

#### 下载

```bash
# vue2 项目下载3.x版本
npm i vue-router@3
```

#### 引入、注册、创建、导出

```javascript
// src/router/index.js
import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const router = new VueRouter()

export default router
```

#### 挂载

```javascript
// src/main.js
new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
```

#### 使用

（1）配置路由路径

```javascript
import Layout from '@/views/layout'
import Login from '@/views/login'
import SearchList from '@/views/search/list'
import Search from '@/views/search'
import ProDetail from '@/views/proDetail'
import Pay from '@/views/pay'
import MyOrder from '@/views/myOrder'

import Home from '@/views/layout/home'
import Category from '@/views/layout/category'
import Cart from '@/views/layout/cart'
import User from '@/views/layout/user'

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
```

（2）配置路由出口

```vue
<template>
  <div id="app">
    <router-view/>
  </div>
</template>
```

#### 跳转 - push & replace

- **`push`**：**添加**一条新记录（像点击链接），点击浏览器后退按钮可以回到当前页。
- **`replace`**：**替换**当前记录（像重定向），点击浏览器后退按钮**不会**回到当前页，而是回到更早的页面。

```javascript
// 使用 push 跳转到 /pageB
this.$router.push('/pageB')
// 历史记录：/pageA -> /pageB
// 点击后退：回到 /pageA

// 使用 replace 跳转到 /pageB
this.$router.replace('/pageB')
// 历史记录：/pageA 被替换为 /pageB （实际栈里只有 /pageB）
// 点击后退：回到 /pageA 之前的页面（甚至可能退出应用）
```

##### 在项目中的应用 - 页面回跳

```javascript
// src/views/proDetail/index.vue

// 加入购物车
    async addCart () {
      // 判断token是否存在
      if (!this.$store.getters.token) {
        this.$dialog.confirm({
          title: '温馨提示',
          message: '此时需要登录才能进行操作哦~',
          confirmButtonText: '去登录',
          cancelButtonText: '再逛逛'
        }).then(() => {
          // 如果希望，跳转到登录 => 登录后能回跳回来，需要再跳转
          this.$router.replace({
            path: '/login',
            query: {
              backUrl: this.$route.fullPath
            }
          })
        }).catch(() => {})
        return
      }
```

```javascript
// src/views/login/index.vue

// 进行判断，看有无回跳地址
// 如果有 => 说明是其他页面，拦截到登录来的，需要回跳
// 如果没有 => 正常去首页
const url = this.$route.query.backUrl || '/'
this.$router.replace(url)
```

------



### 4.组件存放

#### 页面组件

页面展示 - 配合路由用，置于**src/views**文件夹

#### 复用组件

展示数据 - 常用于复用，置于**src/components**文件夹

![image-20260710155835332](C:\Users\19372\AppData\Roaming\Typora\typora-user-images\image-20260710155835332.png)

------



### 5.request模块 - axios 封装

使用 axios 来**请求后端接口**, 一般都会对 axios 进行 **一些配置** (比如: 配置基础地址，请求响应拦截器等) 

所以**项目开发**中, 都会对 axios 进行基本的**二次封装**, 单独封装到一个 request 模块中, 便于**维护使用**

配置代码参考官方文档：[起步 | Axios中文文档 | Axios中文网](https://www.axios-http.cn/docs/intro)

#### 创建实例

```javascript
// utils/request.js

import axios from 'axios'
// 创建axios实例，将来对创建出来的axios实例自定义配置
// 好处：不会污染原来的axios实例
const instance = axios.create({
  baseURL: 'http://smart-shop.itheima.net/index.php?s=/api',
  timeout: 1000
})
```

#### 请求-响应拦截器

```javascript
// utils/request.js

// 自定义配置：请求 / 响应拦截器
// 添加请求拦截器
instance.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  return config
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error)
})

// 添加响应拦截器
instance.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么（axios通常会多包装一层data）
  return response.data
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  return Promise.reject(error)
})

// 导出配置好的axios实例
export default instance
```

#### Token携带

通过**config.headers**对每次请求携带上token，便于对需要授权的接口的请求

```javascript
instance.interceptors.request.use(function (config) {
  // 只要有token，就在请求中携带，便于请求需要授权的接口
  const token = store.getters.token
  if (token) {
    config.headers['Access-Token'] = token
    config.headers.platform = 'H5'
  }

  return config
}
```

------



### 6.api 接口模块

将请求封装成方法，统一存放到 **api 模块**，与页面分离

![image-20260710161206213](C:\Users\19372\AppData\Roaming\Typora\typora-user-images\image-20260710161206213.png)

#### 示例

```javascript
// src/api/login.js

// 此处用于存放所有关于登录的接口请求
import request from '@/utils/request'
// 1. 图形验证码接口
export const getPicCode = () => {
  return request.get('/captcha/image')
}

// 2. 短信验证码接口
export const getMsgCode = (cpatchaCode, captchaKey, mobile) => {
  return request.post('/captcha/sendSmsCaptcha', {
    form: {
      cpatchaCode,
      captchaKey,
      mobile
    }
  }, {
    headers: {
      platform: 'H5'
    }
  })
}
```

#### 好处

1. 请求与页面逻辑分离
2. 相同的请求可以直接复用
3. 请求进行了统一管理

------



### 7.响应拦截器统一返回错误信息

#### Toast组件

vant中的消息组件

两种使用方式

 ① 导入调用 (组件内 或 非组件中均可) 

```javascript
import { Toast } from 'vant'
Toast('提示内容')
```

② 通过this直接调用 (**必须组件内**) 

```javascript
this.$toast('提示内容')
```

本质：将方法，注册挂载到了Vue原型上 Vue.prototype.$toast = xxx

#### 在响应拦截器使用

拦截器不属于组件内，需要通过导入调用

```javascript
// 添加响应拦截器
instance.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么（axios通常会多包装一层data）
  const res = response.data
  if (res.status !== 200) {
    // 弹出错误提示
    Toast(res.message)
    // 抛出一个错误的Promise
    return Promise.reject(res.message)
  }
  return res
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  return Promise.reject(error)
})
```

------



### 8.storage存储模块 - vuex 持久化处理

通过本地存储将数据持久化，避免页面刷新导致数据丢失

#### 序列化

```javascript
// src/utils/storage.js

const INFO_KEY = 'shopping-info'
// 获取个人信息
export const getInfo = () => {
  const defaultObj = { token: '', userId: '' }
  const result = localStorage.getItem(INFO_KEY)
  return result ? JSON.parse(result) : defaultObj
}
// 修改个人信息
export const setInfo = (obj) => {
  localStorage.setItem(INFO_KEY, JSON.stringify(obj))
}
// 删除个人信息
export const removeInfo = () => {
  localStorage.removeItem(INFO_KEY)
}
```

#### Vuex数据实时从本地拿取与修改

```javascript
// src/store/moduels/user.js

import { getInfo, setInfo } from '@/utils/storage'

export default {
  namespaced: true,
  state () {
    return {
      userInfo: getInfo()
    }
  },
  mutations: {
    setUserInfo (state, obj) {
      state.userInfo = obj
      setInfo(obj)
    }
  },
  actions: {},
  getters: {}
}
```

------



### 9.添加请求 loading 效果

统一在每次请求后台时，添加 loading 效果 添加请求 loading 效果 

#### 背景

有时候因为网络原因，一次请求的结果可能需要一段时间后才能回来， 此时，需要给用户 添加 loading 提示。

#### 好处

1. 节流处理：防止用户在一次请求还没回来之前，多次进行点击，发送无效请求 
2. 友好提示：告知用户，目前是在加载中，请耐心等待，用户体验会更好

#### 请求拦截器打开loading

```javascript
instance.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  // 开启loading 禁止背景点击（节流，防止多次无效请求）
  Toast.loading({
    message: '加载中...',
    forbidClick: true, // 禁止背景点击
    loadingType: 'spinner',
    duration: 0 // 持续时间无限
  })
  return config
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error)
})
```

#### 响应拦截器关闭loading

```javascript
instance.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么（axios通常会多包装一层data）
  const res = response.data
  if (res.status !== 200) {
    // 弹出错误提示
    Toast(res.message)
    // 抛出一个错误的Promise
    return Promise.reject(res.message)
  } else {
    // 正确情况，直接走业务核心逻辑，清除loading
    Toast.clear()
  }
  return res
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  return Promise.reject(error)
})
```

------



### 10.页面访问拦截

基于全局前置守卫，进行页面访问拦截处理

#### 背景

智慧商城项目，大部分页面，**游客都可以直接访问**, 如遇到需要登录才能进行的操作，提示并跳转到登录 但是：对于支付页，订单页等，必须是登录的用户才能访问的，游客不能进入该页面，需要做**拦截处理**

![image-20260710165407723](C:\Users\19372\AppData\Roaming\Typora\typora-user-images\image-20260710165407723.png)

#### 全局前置导航守卫

所有的路由在真正访问到之前（解析渲染对应组件页面之前），都要经过全局前置导航守卫

只有全局前置导航守卫放行了，才会到达对应的页面

```javascript
router.beforeEach((to, from, next) => {
	// to:   到哪里去，到哪里的完整路由信息对象（路径，参数）
    // from: 从哪里来，从哪里的完整路由信息对象（路径，参数）
    // next(): 是否放行
    // (1) next(): 直接放行
    // (2) next(路径): 直接拦截，拦截到next里面配置的路径
})
```

#### 示例

```javascript
// src/router/index.js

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
```

------



### 11.mixins模块复用

**Mixins** 是 Vue.js 中一种**分发可复用功能**的方式，可以将多个组件共用的选项（data、methods、computed、生命周期钩子等）抽取成一个独立的对象，然后在需要的组件中混入使用。

#### 背景

假设你有多个组件都需要：

- 相同的 `data` 数据
- 相同的方法（如格式化日期、防抖节流）
- 相同的生命周期逻辑（如页面加载时请求数据）

如果不复用，每个组件都要重复写一遍，造成代码冗余和维护困难。Mixins 就是解决这个问题的。

#### 示例 - 复用登录确认逻辑

##### 定义

```javascript
// src/mixins/loginConfirm.js

export default {
  methods: {
    // 登录确认
    loginConfirm () {
      // 判断token是否存在
      if (!this.$store.getters.token) {
        this.$dialog.confirm({
          title: '温馨提示',
          message: '此时需要登录才能进行操作哦~',
          confirmButtonText: '去登录',
          cancelButtonText: '再逛逛'
        }).then(() => {
          // 如果希望，跳转到登录 => 登录后能回跳回来，需要再跳转
          this.$router.replace({
            path: '/login',
            query: {
              backUrl: this.$route.fullPath
            }
          })
        }).catch(() => {})
        return true
      }
      return false
    }
  }
}
```

##### 在组件间使用

```javascript
import loginConfirm from '@/mixins/loginConfirm'

export default {
  name: 'ProDetail',
  // 引入
  mixins: [loginConfirm],
  components: {
    CountBox
  },
  ...
}
  
// 加入购物车
async addCart () {
  if (this.loginConfirm()) {
    return
  }
  ...
}

// 跳转支付
goPay () {
  if (this.loginConfirm()) {
    return
  }
  ...
}
```

#### 合并规则

当组件和 Mixin 有**同名选项**时，Vue 有特定的合并策略：

|         选项类型         |          合并规则          |                 示例                 |
| :----------------------: | :------------------------: | :----------------------------------: |
|         **data**         |   递归合并，**组件优先**   |         同名 key 以组件为准          |
|  **methods / computed**  | 同名方法**组件覆盖 mixin** |        组件的方法会覆盖 mixin        |
|     **生命周期钩子**     | **都会执行**，mixin 先执行 | created、mounted 等都先执行 mixin 的 |
| **components / filters** |        **组件优先**        |          同名组件以组件为准          |

------



### 12.项目打包

命令：npm run build 

结果：在项目的根目录会自动创建一个文件夹`dist`, dist中的文件就是打包后的文件，只需要放到服务器中即可。

配置：默认情况下，需要放到服务器根目录打开，如果希望双击运行，需要配置publicPath 配成相对路径

```javascript
// vue.config.js

const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  publicPath: './',
  transpileDependencies: true,
})
```

#### 优化 - 路由懒加载

当打包构建应用时，JavaScript 包会变得非常大，影响页面加载。如果我们能把不同路由对应的组件分割成不同 的代码块，然后当**路由被访问的时候才加载对应组件**，这样就更加**高效**了。

```js
import Vue from 'vue'
import VueRouter from 'vue-router'

// 常用的默认加载
import Home from '@/views/layout/home'
import Category from '@/views/layout/category'
import Cart from '@/views/layout/cart'
import User from '@/views/layout/user'

import store from '@/store'

// 按需加载
const Layout = () => import('@/views/layout')
const Login = () => import('@/views/login')
const SearchList = () => import('@/views/search/list')
const Search = () => import('@/views/search')
const ProDetail = () => import('@/views/proDetail')
const Pay = () => import('@/views/pay')
const MyOrder = () => import('@/views/myOrder')
```

