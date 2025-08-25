<script setup lang="ts">
import type { IProduct } from '@/types/product'

const props = defineProps<{
  product: IProduct
  image: string
}>()
</script>

<template>
  <section class="card">
    <router-link :to="{ name: 'product', params: { id: props.product.id } }" class="card__image-container">
      <img :src="props.image" alt="product image" class="card__product-image" />
    </router-link>
    <div class="card__content">
      <p class="card__product-name">{{ props.product.name }}</p>
      <p class="card__product-price">$ {{ props.product.price }}</p>
    </div>

    <button class="card__button">Agregar</button>
  </section>
</template>

<style scoped lang="scss">
.card {
  background-color: #f2f2f2;
  border-radius: 8px;
  @include flex-column;
  height: 100%;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  transition: all 0.5s ease;

  &:hover {
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
    transform: scale(1.04);
  }

  &__image-container {
    width: 100%;
    height: 280px;
    /* Altura fija para la imagen */
    overflow: hidden;
    /* Recorta la imagen si es necesario */
    border-radius: 8px 8px 0 0;
    cursor: pointer;
  }

  &__product-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    /* Mantiene la relación de aspecto cubriendo el contenedor */
    object-position: center;
    /* Centra la imagen */
  }

  &__content {
    flex: 1;
    /* Ocupa el espacio restante */
    padding: 0.5rem;
  }

  &__product-name {
    margin: 0.5rem 0;
    font-size: 17px;
  }

  &__product-price {
    font-weight: bold;
    margin: 0.5rem 0;
  }

  &__button {
    margin: 0.5rem;
    padding: 0.8rem;
    background-color: $button-color;
    color: white;
    font-size: 15px;
    font-weight: 700;
    border-radius: 12px;
  }

  &__button:hover {
    background-color: $button-color-hover;
  }
}
</style>
