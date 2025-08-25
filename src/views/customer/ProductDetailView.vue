<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'

const route = useRoute()
const productId = computed(() => route.params.id)
const store = useStore()

const product = computed(() => {
  return store.getters['products/productById'](Number(productId.value))
})
</script>
<template>
  <section class="product-detail" v-if="product">
    <div class="product-detail__image"></div>
    <div class="product-detail__content">
      <h1 class="product-detail__title">{{ product.name }}</h1>
      <h2>${{ product.price }}</h2>
      <p>{{ product.description }}</p>
      <button class="product-detail__button">Agregar al carrito</button>
    </div>
  </section>

  <div v-else>
    <p>Producto no encontrado.</p>
  </div>
</template>
<style scoped lang="scss">
.product-detail {
  width: 100%;
  margin-top: 50px;
  @include flex-column;

  &__image {
    background-image: url('../../assets/gift.jpg');
    background-size: cover;
    background-position: center;
    width: 100%;
    height: 400px;
  }

  &__content {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
    @include flex-column;
  }

  &__title {
    font-weight: 400;
  }

  &__button {
    margin: 20px 0;
    padding: 1.2rem;
    background-color: $button-color;
    color: white;
    font-size: 16px;
    font-weight: 700;
    border-radius: 4px;
    /* Este es un comentario */
  }

  &__button:hover {
    background-color: $button-color-hover;
  }
}

@media (min-width: 600px) {
  .product-detail {
    flex-direction: row;
    align-items: center;
  }

  .product-detail__image {
    flex: 1;
    height: 450px;
  }
  .product-detail__content {
    flex: 1;
    padding: 30px;
  }
}
@media (min-width: 1024px) {
  .product-detail__image {
    height: 600px;
  }
}
</style>
