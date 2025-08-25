<script setup lang="ts">
import { onMounted, computed } from 'vue'
import ProductCard from './ProductCard.vue'
import gift from '../../assets/gift.jpg'
import { useStore } from 'vuex'

const store = useStore()

const products = computed(() => store.getters['products/products'])
const isLoading = computed(() => store.getters['products/isLoading'])

const fetchProducts = async () => {
  try {
    await store.dispatch('products/fetchProducts')
  } catch (error) {
    console.error(error)
  }
}

onMounted(() => {
  fetchProducts()
})
</script>
<template>
  <section class="product-menu">
    <h1>Productos</h1>
    <article v-if="isLoading" class="product-menu__loading">
      <h2>Cargando...</h2>
    </article>
    <article v-else class="product-menu__card-container">
      <div v-for="product in products" :key="product.id">
        <ProductCard :product="product" :image="gift" />
      </div>
    </article>
  </section>
</template>
<style scoped lang="scss">
.product-menu {
  width: 100%;
  height: 100%;
  padding: 30px 0;

  &__card-container {
    display: grid;
    gap: 1.5rem;
    /* Por defecto (pantallas pequeñas): 1 columna */
    grid-template-columns: repeat(1, 1fr);
  }

  &__loading {
    height: calc(100vh - 64px);
    @include flex-align-center(center);
    animation: loading 1s linear infinite alternate;
  }
}

@keyframes loading {
  0% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

/* Pantallas medianas: 2 columnas */
@media (min-width: 600px) {
  .product-menu__card-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Pantallas grandes: 4 columnas */
@media (min-width: 1024px) {
  .product-menu__card-container {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
