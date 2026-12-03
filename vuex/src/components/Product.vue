<template>
    <h2>Product</h2>
    <p>{{ $store.state.price }}</p>
    <hr>
    <button class="btn btn-success" @click="$store.commit('decrease')">-1</button>
    <button class="btn btn-success" @click="$store.commit('increase')">+1</button>
</template>
<script>

</script>
