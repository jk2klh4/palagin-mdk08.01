<template>
  <div class="cart">
    <div>В корзине: {{ cartCount }}</div>
    <div>Всего: {{ cartTotal }}</div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  computed: {
    ...mapGetters(['cartCount', 'cartTotal'])
  }
}
</script>