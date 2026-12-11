<template>
  <div class="ft-container home">
    <!-- 主視覺 -->
    <section class="hero" aria-labelledby="hero-title">
      <img
        class="hero__img"
        src="../assets/images/banner-image.jpg"
        alt=""
        width="1920"
        height="898"
        fetchpriority="high"
      />
      <div class="hero__text">
        <p class="hero__eyebrow">FOX TEA 精選台灣茶</p>
        <h1 id="hero-title">一杯好茶，<br />讓日常慢下來</h1>
        <router-link to="/products" class="btn btn-light btn-lg hero__cta">
          開始選購 <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </router-link>
      </div>
    </section>

    <!-- 分類捷徑 -->
    <nav class="ft-panel cats" aria-label="商品分類">
      <router-link to="/products" class="cat">
        <span class="cat__icon"
          ><i class="bi bi-grid-fill" aria-hidden="true"></i
        ></span>
        全部商品
      </router-link>
      <router-link
        v-for="c in categories"
        :key="c.value"
        :to="{ path: '/products', query: { category: c.value } }"
        class="cat"
      >
        <span class="cat__icon"
          ><i class="bi" :class="c.icon" aria-hidden="true"></i
        ></span>
        {{ c.label }}
      </router-link>
      <router-link to="/cart" class="cat">
        <span class="cat__icon"
          ><i class="bi bi-cart-check-fill" aria-hidden="true"></i
        ></span>
        我的購物車
      </router-link>
    </nav>

    <!-- 特價 -->
    <section
      v-if="onSale.length"
      class="ft-panel block"
      aria-labelledby="sale-title"
    >
      <div class="block__head">
        <h2 id="sale-title" class="ft-section-title">限時特價</h2>
        <router-link to="/products?sort=discount" class="more">
          看更多 <i class="bi bi-chevron-right" aria-hidden="true"></i>
        </router-link>
      </div>
      <div class="rail">
        <div v-for="item in onSale" :key="item.id" class="rail__item">
          <ProductCard
            :product="item"
            :loading="loadingItem === item.id"
            @add="add"
          />
        </div>
      </div>
    </section>

    <!-- 推薦商品 -->
    <section class="block" aria-labelledby="rec-title">
      <div class="block__head block__head--bar">
        <h2 id="rec-title" class="ft-section-title">為你推薦</h2>
      </div>

      <div v-if="status === 'loading'" class="grid" aria-busy="true">
        <div v-for="n in 10" :key="n" class="ft-panel ft-skeleton-card">
          <div class="ft-skeleton ft-skeleton-card__img"></div>
          <div class="ft-skeleton ft-skeleton-card__line"></div>
          <div class="ft-skeleton ft-skeleton-card__line short"></div>
        </div>
        <span class="visually-hidden">商品載入中</span>
      </div>

      <div v-else-if="status === 'error'" class="ft-panel ft-state">
        <i class="bi bi-wifi-off" aria-hidden="true"></i>
        <p>商品載入失敗，請檢查網路連線。</p>
        <button
          type="button"
          class="btn btn-outline-primary"
          @click="getProducts"
        >
          重新載入
        </button>
      </div>

      <div v-else class="grid">
        <ProductCard
          v-for="item in products"
          :key="item.id"
          :product="item"
          :loading="loadingItem === item.id"
          @add="add"
        />
      </div>

      <div v-if="status === 'done' && products.length" class="text-center mt-4">
        <router-link to="/products" class="btn btn-outline-primary px-5">
          查看全部商品
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
import ProductCard from '@/components/shop/ProductCard.vue'
import { categories } from '@/methods/categories'
import { apiUrl } from '@/methods/api'
import { addToCart } from '@/methods/cartActions'

export default {
  name: 'ShopHome',
  components: { ProductCard },
  data() {
    return {
      categories,
      products: [],
      status: 'loading', // loading | done | error
      loadingItem: '',
    }
  },
  computed: {
    onSale() {
      return this.products
        .filter((p) => p.origin_price > p.price)
        .sort((a, b) => b.origin_price / b.price - a.origin_price / a.price)
        .slice(0, 8)
    },
  },
  created() {
    this.getProducts()
  },
  methods: {
    getProducts() {
      this.status = 'loading'
      this.$http
        .get(apiUrl('products/all'))
        .then((res) => {
          if (!res.data.success) throw new Error('api')
          this.products = res.data.products.slice(0, 20)
          this.status = 'done'
        })
        .catch(() => {
          this.status = 'error'
        })
    },
    add(id) {
      this.loadingItem = id
      addToCart(id).finally(() => {
        this.loadingItem = ''
      })
    },
  },
}
</script>

<style scoped lang="scss">
.home {
  padding-top: var(--ft-space-4);
}

// ---- 主視覺 ----
.hero {
  position: relative;
  overflow: hidden;
  border-radius: var(--ft-radius);
  margin-bottom: var(--ft-space-4);
  color: #fff;
  background: var(--ft-green-dark);
}
.hero__img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;

  @media (min-width: 768px) {
    aspect-ratio: 3 / 1;
  }
}
.hero__text {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: var(--ft-space-5);
  background: linear-gradient(
    0deg,
    rgba(20, 30, 25, 0.75),
    rgba(20, 30, 25, 0) 70%
  );

  @media (min-width: 768px) {
    justify-content: center;
    padding: var(--ft-space-7);
    background: linear-gradient(
      90deg,
      rgba(20, 30, 25, 0.7),
      rgba(20, 30, 25, 0) 60%
    );
  }

  h1 {
    margin-bottom: var(--ft-space-4);
    font-family: Georgia, 'Noto Serif TC', serif;
    font-size: clamp(1.75rem, 4vw, 2.75rem);
  }
}
.hero__eyebrow {
  margin-bottom: var(--ft-space-2);
  font-size: 0.875rem;
  letter-spacing: 0.1em;
  opacity: 0.9;
}
.hero__cta {
  align-self: flex-start;
  font-weight: 700;
  color: var(--ft-green-dark);
}

// ---- 分類捷徑 ----
.cats {
  display: grid;
  // 手機 5 欄（兩排），平板以上一排排完
  grid-template-columns: repeat(5, 1fr);
  row-gap: var(--ft-space-2);
  margin-bottom: var(--ft-space-4);
  padding: var(--ft-space-4) var(--ft-space-2);

  @media (min-width: 768px) {
    grid-template-columns: repeat(9, 1fr);
  }
}
.cat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ft-space-2);
  padding: var(--ft-space-2) 0;
  border-radius: var(--ft-radius);
  color: var(--ft-ink);
  font-size: 0.75rem;
  text-align: center;
  text-decoration: none;

  &:hover {
    color: var(--ft-green);
  }
  @media (min-width: 768px) {
    font-size: 0.875rem;
  }
}
.cat__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--ft-green-soft);
  color: var(--ft-green);
  font-size: 1.375rem;

  @media (min-width: 768px) {
    width: 60px;
    height: 60px;
    font-size: 1.625rem;
  }
}

// ---- 區塊 ----
.block {
  margin-bottom: var(--ft-space-4);
}
.ft-panel.block {
  padding: var(--ft-space-4);
}
.block__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--ft-space-3);
}
.block__head--bar {
  padding: var(--ft-space-3) var(--ft-space-4);
  background: #fff;
  border-bottom: 3px solid var(--ft-green);
  border-radius: var(--ft-radius) var(--ft-radius) 0 0;
  margin-bottom: var(--ft-space-3);
}
.more {
  font-size: 0.875rem;
}

// 橫向捲動列
.rail {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 42%;
  gap: var(--ft-space-2);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: var(--ft-space-2);

  @media (min-width: 768px) {
    grid-auto-columns: calc((100% - 5 * var(--ft-space-2)) / 6);
  }
}
.rail__item {
  scroll-snap-align: start;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--ft-space-2);

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
  @media (min-width: 1200px) {
    grid-template-columns: repeat(5, 1fr);
  }
}
</style>
