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
  actions: {
    logout (context) {
      // 清除个人信息
      context.commit('setUserInfo', {})
      // 清除 购物车列表(跨域)
      context.commit('cart/setCartList', [], { root: true })
    }
  },
  getters: {}
}
