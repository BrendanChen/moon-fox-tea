<template>
  <div>
    <div class="admin-head">
      <div>
        <h1>訂單管理</h1>
        <p>點「檢視」看訂單細節，或直接切換付款狀態</p>
      </div>
    </div>

    <div class="admin-card">
      <div v-if="isLoading" class="text-center py-5 text-secondary">
        <span class="spinner-border" aria-hidden="true"></span>
        <span class="visually-hidden">載入中</span>
      </div>
      <div v-else-if="!orders.length" class="ft-state">
        <i class="bi bi-receipt" aria-hidden="true"></i>
        <p>目前沒有訂單</p>
      </div>
      <div v-else class="table-responsive">
        <table class="table table-hover table-stack">
          <thead>
            <tr>
              <th scope="col">下單時間</th>
              <th scope="col">訂購人</th>
              <th scope="col">商品</th>
              <th scope="col" class="text-end">金額</th>
              <th scope="col">付款狀態</th>
              <th scope="col" class="text-end">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in orders" :key="item.id">
              <td class="cell-main text-secondary small">
                {{ formatDate(item.create_at) }}
              </td>
              <td data-label="訂購人">
                <span class="fw-medium">{{ item.user?.name }}</span>
                <small class="d-block text-secondary text-break">{{
                  item.user?.email
                }}</small>
              </td>
              <td data-label="商品" class="small">
                {{ productSummary(item) }}
              </td>
              <td data-label="金額" class="text-md-end fw-bold">
                ${{ $filters.currency(item.total) }}
              </td>
              <td>
                <div class="form-check form-switch mb-0">
                  <input
                    :id="`paid-${item.id}`"
                    class="form-check-input"
                    type="checkbox"
                    role="switch"
                    :checked="item.is_paid"
                    :disabled="savingId === item.id"
                    @change="
                      updatePaid({ ...item, is_paid: $event.target.checked })
                    "
                  />
                  <label
                    class="form-check-label small"
                    :for="`paid-${item.id}`"
                  >
                    <span
                      :class="item.is_paid ? 'text-success' : 'text-secondary'"
                    >
                      {{ item.is_paid ? '已付款' : '未付款' }}
                    </span>
                  </label>
                </div>
              </td>
              <td class="cell-actions text-md-end">
                <div class="d-flex gap-2 justify-content-md-end">
                  <button
                    class="btn btn-outline-primary btn-sm"
                    type="button"
                    @click="openOrder(item)"
                  >
                    <i class="bi bi-eye" aria-hidden="true"></i> 檢視
                  </button>
                  <button
                    class="btn btn-outline-danger btn-sm"
                    type="button"
                    @click="openDel(item)"
                  >
                    <i class="bi bi-trash3" aria-hidden="true"></i> 刪除
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <PaginationVue :pages="pagination" @emit-pages="getOrders" />
    <OrderModal
      ref="orderModal"
      :order="tempOrder"
      :saving="savingId === tempOrder.id"
      @toggle-paid="updatePaid"
    />
    <DelModal ref="delModal" :item="delItem" kind="訂單" @del-item="delOrder" />
  </div>
</template>

<script>
import PaginationVue from '@/components/PaginationVue.vue'
import DelModal from '@/components/DelModal.vue'
import OrderModal from '@/components/admin/OrderModal.vue'
import { adminUrl } from '@/methods/api'

export default {
  components: { PaginationVue, DelModal, OrderModal },
  inject: ['emitter'],
  data() {
    return {
      orders: [],
      pagination: {},
      isLoading: false,
      tempOrder: {},
      delItem: {},
      savingId: '',
    }
  },
  created() {
    this.getOrders()
  },
  methods: {
    getOrders(page = 1) {
      this.isLoading = true
      this.$http
        .get(adminUrl(`orders?page=${page}`))
        .then((res) => {
          if (res.data.success) {
            this.orders = res.data.orders
            this.pagination = res.data.pagination
          }
        })
        .finally(() => {
          this.isLoading = false
        })
    },
    formatDate(unix) {
      return unix
        ? new Date(unix * 1000).toLocaleString('zh-TW', {
            dateStyle: 'short',
            timeStyle: 'short',
          })
        : ''
    },
    productSummary(order) {
      const items = Object.values(order.products || {})
      if (!items.length) return '—'
      const first = items[0].product?.title || ''
      return items.length > 1 ? `${first} 等 ${items.length} 項` : first
    },
    openOrder(item) {
      this.tempOrder = { ...item }
      this.$refs.orderModal.showModal()
    },
    updatePaid(order) {
      this.savingId = order.id
      this.$http
        .put(adminUrl(`order/${order.id}`), { data: { ...order } })
        .then((res) => {
          if (!res.data.success) throw new Error('api')
          // 同步列表與彈窗裡的狀態
          const target = this.orders.find((o) => o.id === order.id)
          if (target) target.is_paid = order.is_paid
          if (this.tempOrder.id === order.id)
            this.tempOrder = { ...this.tempOrder, is_paid: order.is_paid }
          this.emitter.emit('push-message', {
            style: 'success',
            title: '付款狀態已更新',
          })
        })
        .catch(() => {
          this.emitter.emit('push-message', {
            style: 'danger',
            title: '更新失敗',
          })
          this.getOrders(this.pagination.current_page || 1)
        })
        .finally(() => {
          this.savingId = ''
        })
    },
    openDel(item) {
      this.delItem = {
        id: item.id,
        title: `${item.user?.name || ''} 的訂單（$${item.total}）`,
      }
      this.$refs.delModal.showModal()
    },
    delOrder() {
      this.$http.delete(adminUrl(`order/${this.delItem.id}`)).then((res) => {
        this.$refs.delModal.hideModal()
        this.emitter.emit('push-message', {
          style: res.data.success ? 'success' : 'danger',
          title: res.data.success ? '訂單已刪除' : '刪除失敗',
        })
        this.getOrders(this.pagination.current_page || 1)
      })
    },
  },
}
</script>
