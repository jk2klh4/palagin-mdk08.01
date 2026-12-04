<template>
  <main class="main">
    <h1 class="page-title">Каталог товаров</h1>

    <ul class="cards">
      <Card
        v-for="good in goods"
        :key="good.id"
        :good="good"
      />
    </ul>
  </main>
</template>

<script>
import Card from './Card.vue'

export default {
  components: { Card },
  computed: {
    goods() {
      return this.$store.state.goods
    }
  }
}
</script>