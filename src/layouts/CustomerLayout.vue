<script setup lang="ts">
import { RouterView } from 'vue-router'
import HeaderNavbar from '@/components/HeaderNavbar.vue'
</script>

<template>
  <div class="app">
    <HeaderNavbar />
    <div class="app__view">
      <div class="app__container">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.app {
  @include flex-column;
  min-height: 100vh;
  width: 100%;

  &__view {
    flex: 1;
    overflow: auto;
    display: flex;
    justify-content: center;
  }
  &__container {
    display: flex;
    width: 1300px;
    height: 100%;
    padding: 0 1rem;
  }
}
</style>
