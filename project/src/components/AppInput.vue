<template>
  <div class="form-group">
    <label>
      {{ label }}
      <fa-icon
        v-if="activated"
        :icon="valid ? 'check-circle' : 'exclamation-circle'"
        :class="valid ? 'text-success' : 'text-danger'"
      />
    </label>
    <input
      type="text"
      class="form-control"
      :value="value"
      @input="activated = true; $emit('updated', $event.target.value)">
    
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