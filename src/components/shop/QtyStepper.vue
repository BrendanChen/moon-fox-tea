<template>
  <div class="ft-qty" role="group" :aria-label="label">
    <button
      type="button"
      :disabled="disabled || modelValue <= min"
      aria-label="減少數量"
      @click="set(modelValue - 1)"
    >
      <i class="bi bi-dash" aria-hidden="true"></i>
    </button>
    <input
      type="number"
      inputmode="numeric"
      :min="min"
      :max="max"
      :value="modelValue"
      :disabled="disabled"
      aria-label="數量"
      @change="set(Number($event.target.value))"
    />
    <button
      type="button"
      :disabled="disabled || modelValue >= max"
      aria-label="增加數量"
      @click="set(modelValue + 1)"
    >
      <i class="bi bi-plus" aria-hidden="true"></i>
    </button>
  </div>
</template>

<script>
// 數量選擇器：v-model 綁定數量，數值會限制在 min ~ max 之間
export default {
  name: 'QtyStepper',
  props: {
    modelValue: { type: Number, default: 1 },
    min: { type: Number, default: 1 },
    max: { type: Number, default: 99 },
    disabled: { type: Boolean, default: false },
    label: { type: String, default: '選擇數量' },
  },
  emits: ['update:modelValue'],
  methods: {
    set(value) {
      const n = Number.isFinite(value) ? Math.round(value) : this.min
      const clamped = Math.min(this.max, Math.max(this.min, n))
      if (clamped !== this.modelValue) {
        this.$emit('update:modelValue', clamped)
      } else {
        // 輸入不合法時把輸入框還原成目前的數量
        this.$forceUpdate()
      }
    },
  },
}
</script>
