<template>
  <header class="header">
    <a class="logo" href="">Logo</a>

    <nav class="menu">
      <a class="menu__link" href="">Каталог</a>
      <a class="menu__link" href="">О нас</a>
      <a class="menu__link" href="">Отзывы</a>
      <a class="menu__link" href="">Контакты</a>
    </nav>

    <a class="header__phone" href="">+7 999 999 99 99</a>
    <Cart />
  </header>
</template>

<script>
import Cart from './Cart.vue'

export default {
  components: { Cart }
}
</script>
