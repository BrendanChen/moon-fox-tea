import axios from 'axios'
import cartHelper from './cartHelper'
import emitter from './emitter'
import { apiUrl } from './api'

// 加入購物車（商品列表、商品頁、首頁共用）
// 規則跟原本一樣：已經在購物車裡的商品不會重複加入，請使用者到購物車調整數量
export function addToCart(id, qty = 1) {
  if (cartHelper.isInCart(id)) {
    emitter.emit('push-message', {
      style: 'secondary',
      title: '此商品已在購物車中',
      content: '可以到購物車調整數量',
    })
    return Promise.resolve(false)
  }

  return axios
    .post(apiUrl('cart'), { data: { product_id: id, qty } })
    .then((res) => {
      if (res.data.success) {
        cartHelper.addCartItem(id)
        emitter.emit('push-message', {
          style: 'success',
          title: '已加入購物車',
        })
        return true
      }
      emitter.emit('push-message', { style: 'danger', title: '加入購物車失敗' })
      return false
    })
    .catch(() => {
      emitter.emit('push-message', {
        style: 'danger',
        title: '加入購物車失敗',
        content: '請檢查網路連線後再試一次',
      })
      return false
    })
}
