<template>
  <main v-if="good" class="main">
    <h1>{{ good.name }}</h1>
    <img :src="good.img">
    <p>{{ good.description }}</p>
    <p>{{ good.price }}</p>
  </main>
  <E404 v-else />
</template>

<script>
import E404 from './E404.vue'

export default {
  components: { E404 },
  computed: {
    good() {
      const id = Number(this.$route.params.id)
      return this.$store.state.goods.find(g => g.id === id)
    }
  }
}
</script>