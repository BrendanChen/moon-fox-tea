<template>
  <div
    class="toast align-items-center border-0 shadow"
    role="status"
    aria-atomic="true"
    ref="toast"
  >
    <div class="d-flex">
      <div class="toast-body d-flex gap-2">
        <i
          class="bi fs-5 lh-1"
          :class="[icon, `text-${msg.style}`]"
          aria-hidden="true"
        ></i>
        <div>
          <strong class="d-block">{{ msg.title }}</strong>
          <span v-if="msg.content" class="text-secondary small">{{
            msg.content
          }}</span>
        </div>
      </div>
      <button
        type="button"
        class="btn-close me-2 m-auto"
        data-bs-dismiss="toast"
        aria-label="關閉通知"
      ></button>
    </div>
  </div>
</template>
<script>
import Toast from 'bootstrap/js/dist/toast'

export default {
  name: 'ToastVue',
  props: ['msg'],
  computed: {
    icon() {
      if (this.msg.style === 'danger') return 'bi-x-circle-fill'
      if (this.msg.style === 'success') return 'bi-check-circle-fill'
      return 'bi-info-circle-fill'
    },
  },
  mounted() {
    const toast = new Toast(this.$refs.toast, { delay: 4000 })
    toast.show()
  },
}
</script>
