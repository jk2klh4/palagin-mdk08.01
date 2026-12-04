<template>
  <li class="card">
    <img :src="good.img">
    <h2>{{ good.name }}</h2>
    <p>{{ good.description }}</p>
    <p>{{ good.price }}</p>

    <router-link :to="'/product/' + good.id">
      Подробнее
    </router-link>

    <button class="btn btn-success" @click="$store.commit('addToCart', good.id)">
      Добавить в корзину
    </button>
  </li>
</template>

<script>
export default {
  name: 'Card',
  props: {
    good: { type: Object, required: true }
  }
}
</script>
