<template>
  <div class="ft-container auth-page">
    <div class="ft-panel auth-card">
      <h1 class="auth-title">註冊會員</h1>

      <p v-if="isDemo" class="alert alert-warning small" role="note">
        <i class="bi bi-info-circle" aria-hidden="true"></i>
        示範模式：會員帳號只存在這台裝置的瀏覽器，換裝置就看不到。請不要使用你在其他網站的密碼。
      </p>

      <v-form v-slot="{ errors }" @submit="submit">
        <div class="mb-3">
          <label for="reg-name" class="form-label">姓名</label>
          <v-field
            id="reg-name"
            v-model="form.name"
            name="name"
            type="text"
            class="form-control form-control-lg"
            rules="required"
            autocomplete="name"
            :class="{ 'is-invalid': errors.name }"
            :label="'姓名'"
          />
          <error-message name="name" class="invalid-feedback" />
        </div>
        <div class="mb-3">
          <label for="reg-email" class="form-label">Email</label>
          <v-field
            id="reg-email"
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
          <label for="reg-password" class="form-label">密碼</label>
          <v-field
            id="reg-password"
            v-model="form.password"
            name="password"
            type="password"
            class="form-control form-control-lg"
            rules="required|min:8"
            autocomplete="new-password"
            aria-describedby="reg-password-hint"
            :class="{ 'is-invalid': errors.password }"
            :label="'密碼'"
          />
          <error-message name="password" class="invalid-feedback" />
          <div id="reg-password-hint" class="form-text">至少 8 個字元</div>
        </div>
        <div class="mb-4">
          <label for="reg-confirm" class="form-label">確認密碼</label>
          <v-field
            id="reg-confirm"
            v-model="form.confirm"
            name="confirm"
            type="password"
            class="form-control form-control-lg"
            rules="required|confirmed:@password"
            autocomplete="new-password"
            :class="{ 'is-invalid': errors.confirm }"
            :label="'確認密碼'"
          />
          <error-message name="confirm" class="invalid-feedback" />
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
          註冊
        </button>
      </v-form>

      <p class="auth-foot">
        已經有帳號了？
        <router-link :to="{ path: '/member/login', query: $route.query }"
          >登入</router-link
        >
      </p>
    </div>
  </div>
</template>

<script>
import memberAuth, { IS_DEMO } from '@/methods/memberAuth'

export default {
  inject: ['emitter'],
  data() {
    return {
      isDemo: IS_DEMO,
      form: { name: '', email: '', password: '', confirm: '' },
      loading: false,
      error: '',
    }
  },
  methods: {
    async submit() {
      this.loading = true
      this.error = ''
      try {
        const member = await memberAuth.register(this.form)
        this.$router.replace(this.$route.query.redirect || '/member')
        this.emitter.emit('push-message', {
          style: 'success',
          title: `註冊成功，歡迎 ${member.name}`,
        })
      } catch (e) {
        this.error = e.message
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped lang="scss">
@import './auth';
</style>
