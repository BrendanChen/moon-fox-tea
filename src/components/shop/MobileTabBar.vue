<template>
  <nav class="tabbar d-lg-none" aria-label="手機主選單">
    <router-link
      v-for="t in tabs"
      :key="t.to"
      :to="t.to"
      class="tab"
      :class="{ active: isActive(t) }"
      :aria-current="isActive(t) ? 'page' : null"
    >
      <span class="tab__icon">
        <i
          class="bi"
          :class="isActive(t) ? t.iconActive : t.icon"
          aria-hidden="true"
        ></i>
        <span
          v-if="t.badge && cartCount > 0"
          class="tab__badge"
          aria-hidden="true"
          >{{ cartCount > 99 ? '99+' : cartCount }}</span
        >
      </span>
      <span>{{ t.label }}</span>
    </router-link>
  </nav>
</template>

<script>
import emitter from '@/methods/emitter'
import cartHelper from '@/methods/cartHelper'

export default {
  name: 'MobileTabBar',
  data() {
    return {
      cartCount: cartHelper.getCartItemIds().length,
      tabs: [
        {
          to: '/',
          label: '首頁',
          icon: 'bi-house',
          iconActive: 'bi-house-fill',
          exact: true,
        },
        {
          to: '/products',
          label: '商品',
          icon: 'bi-grid',
          iconActive: 'bi-grid-fill',
        },
        {
          to: '/cart',
          label: '購物車',
          icon: 'bi-cart3',
          iconActive: 'bi-cart-fill',
          badge: true,
        },
        {
          to: '/member',
          label: '我的',
          icon: 'bi-person',
          iconActive: 'bi-person-fill',
        },
      ],
    }
  },
  mounted() {
    emitter.on('cartUpdated', this.refresh)
    emitter.on('cartDelete', this.refresh)
  },
  beforeUnmount() {
    emitter.off('cartUpdated', this.refresh)
    emitter.off('cartDelete', this.refresh)
  },
  methods: {
    refresh() {
      this.cartCount = (
        JSON.parse(localStorage.getItem('cartItemIds')) || []
      ).length
    },
    isActive(t) {
      const path = this.$route.path
      return t.exact ? path === t.to : path.startsWith(t.to)
    },
  },
}
</script>

<style scoped lang="scss">
.tabbar {
  position: fixed;
  inset: auto 0 0 0;
  z-index: 1030;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: calc(var(--ft-tabbar-h) + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid var(--ft-line);
  background: #fff;
}
.tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: var(--ft-muted);
  font-size: 0.6875rem;
  text-decoration: none;

  &.active {
    color: var(--ft-green);
    font-weight: 700;
  }
}
.tab__icon {
  position: relative;
  font-size: 1.375rem;
  line-height: 1;
}
.tab__badge {
  position: absolute;
  top: -4px;
  left: 14px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--ft-red);
  color: #fff;
  font-size: 0.625rem;
  font-weight: 700;
  line-height: 18px;
  text-align: center;
}
</style>
