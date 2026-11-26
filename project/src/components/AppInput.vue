<template>
  <div class="form-group">
    <label>
      {{ label }}
      <span
        v-if="activated"
        :class="valid ? 'fa fa-check-circle text-success' : 'fa fa-exclamation-circle text-danger'"></span>
    </label>
    <input
      type="text"
      class="form-control"
      :value="value"
      @input="activated = true; $emit('updated', $event.target.value)"
    >
  </div>
</template>

<script>
export default {
  props: {
    label: { type: String, required: true },
    value: { type: String, required: true },
    valid: { type: Boolean, required: true }
  },
  data() {
    return {
      activated: this.value != ''
    }
  }
}
</script>