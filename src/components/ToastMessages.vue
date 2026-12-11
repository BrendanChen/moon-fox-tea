<template>
  <div class="toast-container ft-toasts" aria-live="polite">
    <ToastVue v-for="msg in messages" :key="msg.id" :msg="msg" />
  </div>
</template>

<script>
import ToastVue from '../components/ToastVue.vue'

let nextId = 0

export default {
  components: { ToastVue },
  data() {
    return {
      messages: [],
    }
  },
  inject: ['emitter'],
  mounted() {
    this.emitter.on('push-message', this.push)
  },
  beforeUnmount() {
    this.emitter.off('push-message', this.push)
  },
  methods: {
    push(message) {
      const { style = 'success', title, content } = message
      this.messages.push({ id: nextId++, style, title, content })
      // 只保留最近 4 則，避免越疊越多
      if (this.messages.length > 4) this.messages.shift()
    },
  },
}
</script>

<style scoped>
.ft-toasts {
  position: fixed;
  top: calc(var(--ft-header-h, 64px) + 0.75rem);
  right: 0.75rem;
  z-index: 1090;
}
</style>
