import axios from 'axios'
import store from '@/store'
import { Toast } from 'vant'
// 创建axios实例，将来对创建出来的axios实例自定义配置
// 好处：不会污染原来的axios实例
const instance = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 自定义配置：请求 / 响应拦截器
// 添加请求拦截器
instance.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  // 开启loading 禁止背景点击（节流，防止多次无效请求）
  Toast.loading({
    message: '加载中...',
    forbidClick: true, // 禁止背景点击
    loadingType: 'spinner',
    duration: 0 // 持续时间无限
  })

  // 只要有token，就在请求中携带，便于请求需要授权的接口
  const token = store.getters.token
  if (token) {
    config.headers['Access-Token'] = token
    config.headers.platform = 'H5'
  }

  return config
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error)
})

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

// 导出配置好的axios实例
export default instance
