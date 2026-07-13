import { delSelect, getCartList, updateCart } from '@/api/cart'
import { Toast } from 'vant'

export default {
  namespaced: true,
  state () {
    return {
      cartList: []
    }
  },
  mutations: {
    setCartList (state, newList) {
      state.cartList = newList
    },
    // 切换选中状态
    toggleCheck (state, goodsId) {
      const good = state.cartList.find(item => item.goods_id === goodsId)
      good.isChecked = !good.isChecked
    },
    // 切换全选状态
    toggleAllCheck (state, flag) {
      state.cartList.forEach(item => {
        item.isChecked = flag
      })
    },
    // 修改数字框数量
    changeCount (state, { goodsId, goodsNum }) {
      const good = state.cartList.find(item => item.goods_id === goodsId)
      good.goods_num = goodsNum
    }
  },
  actions: {
    async getCartAction (context) {
      const { data: { list } } = await getCartList()
      list.forEach(item => {
        item.isChecked = true
      })
      context.commit('setCartList', list)
    },
    // 更新购物车列表
    async updateCartAction (context, { goodsId, goodsNum, goodsSkuId }) {
      // 先本地修改
      context.commit('changeCount', { goodsId, goodsNum })
      // 再同步到后台
      await updateCart(goodsId, goodsNum, goodsSkuId)
    },
    // 删除选中商品
    async delSelectAction (context) {
      const cartIds = context.getters.selCartList.map(item => item.id)
      await delSelect(cartIds)
      Toast('删除成功')

      // 再次从本地拉取
      context.dispatch('getCartAction')
    }
  },
  getters: {
    // 求所有商品的累加总数
    totalNum (state) {
      return state.cartList.reduce((sum, item) => sum + item.goods_num, 0)
    },
    // 选中的商品项
    selCartList (state) {
      return state.cartList.filter(item => item.isChecked)
    },
    // 选中的总价
    selPrice (state, getters) {
      return getters.selCartList.reduce((sum, item) => {
        return sum + item.goods_num * item.goods.goods_price_min
      }, 0).toFixed(2)
    },
    // 选中的商品数量
    selNum (state, getters) {
      return getters.selCartList.reduce((sum, item) => sum + item.goods_num, 0)
    },
    // 是否全部勾选
    isAllChecked (state) {
      return state.cartList.every(item => item.isChecked)
    }
  }
}
