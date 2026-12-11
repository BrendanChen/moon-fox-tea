<template>
  <div class="ft-container auth-page">
    <div class="ft-panel auth-card">
      <h1 class="auth-title">會員登入</h1>

      <p v-if="isDemo" class="alert alert-warning small" role="note">
        <i class="bi bi-info-circle" aria-hidden="true"></i>
        示範模式：會員帳號只存在這台裝置的瀏覽器，換裝置就看不到。請不要使用你在其他網站的密碼。
      </p>

      <v-form v-slot="{ errors }" @submit="submit">
        <div class="mb-3">
          <label for="login-email" class="form-label">Email</label>
          <v-field
            id="login-email"
            v-model="form.email"
            name="email"
            type="email"
            class="form-control form-control-lg"
            rules="required|email"
            autocomplete="email"
            :class="{ 'is-invalid': errors.email }"
            :label="'Email'"
          />
          <error-message name="email" class="invalid-feedback" />
        </div>
        <div class="mb-3">
          <label for="login-password" class="form-label">密碼</label>
          <div class="input-group has-validation">
            <v-field
              id="login-password"
              v-model="form.password"
              name="password"
              :type="showPassword ? 'text' : 'password'"
              class="form-control form-control-lg"
              rules="required"
              autocomplete="current-password"
              :class="{ 'is-invalid': errors.password }"
              :label="'密碼'"
            />
            <button
              type="button"
              class="btn btn-outline-secondary"
              :aria-label="showPassword ? '隱藏密碼' : '顯示密碼'"
              :aria-pressed="showPassword"
              @click="showPassword = !showPassword"
            >
              <i
                class="bi"
                :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"
                aria-hidden="true"
              ></i>
            </button>
            <error-message name="password" class="invalid-feedback" />
          </div>
        </div>

        <p v-if="error" class="text-danger" role="alert">{{ error }}</p>

        <button
          type="submit"
          class="btn btn-primary btn-lg w-100"
          :disabled="loading"
        >
          <span
            v-if="loading"
            class="spinner-border spinner-border-sm me-1"
            aria-hidden="true"
          ></span>
          登入
        </button>
      </v-form>

      <p class="auth-foot">
        還沒有帳號？
        <router-link :to="{ path: '/member/register', query: $route.query }"
          >立即註冊</router-link
        >
      </p>
    </div>
  </div>
</template>

<script>
import memberAuth, { IS_DEMO } from '@/methods/memberAuth'

export default {
  data() {
    return {
      isDemo: IS_DEMO,
      form: { email: '', password: '' },
      showPassword: false,
      loading: false,
      error: '',
    }
  },
  methods: {
    async submit() {
      this.loading = true
      this.error = ''
      try {
        const member = await memberAuth.login(this.form)
        this.$router.replace(this.$route.query.redirect || '/member')
        this.emitter.emit('push-message', {
          style: 'success',
          title: `歡迎回來，${member.name}`,
        })
      } catch (e) {
        this.error = e.message
      } finally {
        this.loading = false
      }
    },
  },
  inject: ['emitter'],
}
</script>

<style scoped lang="scss">
@import './auth';
</style>
