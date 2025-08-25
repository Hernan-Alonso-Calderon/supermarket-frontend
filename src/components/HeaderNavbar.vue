<script setup lang="ts">
import { computed, onMounted } from 'vue'
import router from '../router'
import { useStore } from 'vuex'

const store = useStore()

const isLoggedIn = computed(() => store.getters['auth/isAuthenticated'])

const verifyLogin = async () => {
  try {
    await store.dispatch('auth/verifyLogin')
  } catch (error) {
    console.error(error)
  }
}

const handleLogout = async () => {
  try {
    await store.dispatch('auth/logout')
  } catch (error) {
    console.error(error)
  } finally {
    router.push({ name: 'home' })
  }
}

onMounted(() => {
  verifyLogin()
})
</script>
<template>
  <nav class="nav">
    <menu class="nav__container">
      <router-link to="/home" class="nav__title">Mercado</router-link>

      <div class="nav__links">
        <router-link to="/home" class="nav__link" active-class="nav__link--active"
          >Inicio</router-link
        >
        <div v-if="isLoggedIn">
          <button class="nav__button" @click="handleLogout">Cerrar sesión</button>
        </div>
        <div v-else>
          <router-link to="/login" class="nav__link" active-class="nav__link--active"
            >Iniciar sesión</router-link
          >
        </div>
      </div>
    </menu>
  </nav>
</template>
<style scoped lang="scss">
.nav {
  box-sizing: border-box;
  height: 64px;
  width: 100%;
  background-color: #ffeb38;
  @include flex-align-center(center);

  &__container {
    width: 1300px;
    padding: 0 1rem;
    @include flex-align-center(space-between);
  }

  &__links {
    @include flex-align-center;
    gap: 30px;
  }

  &__link {
    text-decoration: none;
    color: black;
    font-size: 15px;
  }

  &__link--active {
    font-weight: bold;
    color: #eb7e35;
  }

  &__title {
    text-decoration: none;
    color: black;
    font-size: 20px;
    font-weight: 800;
  }

  &__button {
    background-color: $button-color;
    color: white;
    border: none;
    font-size: 15px;
    padding: 10px;
    border-radius: 5px;
    cursor: pointer;
  }

  &__button:hover {
    background-color: $button-color-hover;
  }
}
</style>
