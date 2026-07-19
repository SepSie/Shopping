import request from '@/utils/request'

// 订单结算确认
// cart => obj = { cartIds }
// buyNow => obj = { goodsId, goodsNum, goodsSkuId }
export const checkOrder = (mode, obj) => {
  return request.get('/checkout/order', {
    params: {
      mode, // cart buyNow
      delivery: 10, // 10 配送
      couponId: 0, // 优惠券id 传0不使用
      isUsePoints: 0, // 是否使用积分 0 不使用 1 使用
      payType: 10, // 余额支付
      ...obj
    }
  })
}

// 提交订单
// cart => obj = { cartIds }
// buyNow => obj = { goodsId, goodsNum, goodsSkuId }
export const submitOrder = (mode, obj) => {
  return request.post('checkout/submit', {
    mode,
    delivery: 10,
    couponId: 0, // 优惠券id 传0不使用
    isUsePoints: 0, // 是否使用积分 0 不使用 1 使用
    ...obj
  })
}

// 订单列表
export const getMyOrderList = (dataType, page) => {
  return request.get('/order/list', {
    params: {
      dataType,
      page
    }
  })
}
