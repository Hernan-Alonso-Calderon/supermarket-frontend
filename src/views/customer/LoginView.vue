<script setup lang="ts">
import { reactive, computed } from 'vue'
import router from '../../router'
import { useStore } from 'vuex'
import { isAxiosError } from '@/libs/axiosUtils'
import type { IApiErrorData } from '@/types/api'

const store = useStore()

const login = reactive({
  email: '',
  password: '',
})

const isLoading = computed(() => store.getters['auth/isLoading'])

const handleLogin = async () => {
  try {
    await store.dispatch('auth/login', { ...login })
    console.log('Token: ', store.getters['auth/token'])
    router.push({ name: 'home' })
  } catch (error) {
    if (isAxiosError(error)) {
      if (error.response) {
        // Errores con respuesta del servidor (HTTP 4xx/5xx)
        const { status, data } = error.response

        const errorData = data as IApiErrorData

        if (status === 401) {
          // Credenciales inválidas
          alert('Error: Correo electrónico o contraseña incorrectos')
        } else if (status === 422) {
          // Validación fallida (campos incorrectos)
          const errorMessages = Object.values(errorData.errors ?? {})
            .flat()
            .join('\n')
          alert(`Errores de validación:\n${errorMessages}`)
        } else if (status === 500) {
          // Error interno del servidor (JWT, base de datos, etc.)
          alert('Error interno del servidor. Por favor, inténtalo más tarde.')
        } else {
          // Otros errores HTTP
          alert(`Error inesperado: ${errorData.message || 'Por favor, inténtalo de nuevo'}`)
        }
      } else if (error.request) {
        // La petición fue hecha pero no hubo respuesta (ej: timeout)
        alert('El servidor no respondió. Verifica tu conexión a internet.')
      } else {
        // Error al configurar la petición
        alert('Error al enviar la solicitud. Por favor, inténtalo de nuevo.')
      }
    }
  }
}
</script>
<template>
  <section class="login">
    <form class="login__card" @submit.prevent="handleLogin">
      <h1 class="login__title">Bienvenido</h1>
      <p class="login__subtitle">Ingresa tus credenciales para continuar.</p>
      <label class="login__label" for="email">Email</label>
      <input
        class="login__input"
        type="email"
        id="email"
        name="email"
        placeholder="Email"
        v-model="login.email"
      />

      <label class="login__label" for="password">Password</label>
      <input
        class="login__input"
        type="password"
        id="password"
        name="password"
        placeholder="Password"
        v-model="login.password"
      />

      <button class="login__button" type="submit" :disabled="isLoading">Iniciar sesión</button>
    </form>
  </section>
</template>
<style scoped lang="scss">
.login {
  width: 100%;
  height: calc(100vh - 64px);
  @include flex-align-center(center);

  &__card {
    width: 300px;
    padding: 20px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  }

  &__title {
    margin-bottom: 20px;
    font-weight: 400;
  }

  &__subtitle {
    margin-bottom: 30px;
    font-size: 15px;
    color: #666;
  }

  &__label {
    display: block;
    margin-bottom: 10px;
    font-size: 16px;
  }

  &__input {
    box-sizing: border-box;
    width: 100%;
    padding: 10px;
    margin-bottom: 20px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
  }

  &__button {
    margin-top: 20px;
    width: 100%;
    padding: 10px;
    background-color: $button-color;
    color: white;
    font-size: 16px;
    font-weight: 700;
    border-radius: 4px;
  }

  &__button:disabled {
    background-color: #ccc;
    color: #666;
    cursor: not-allowed;
  }

  &__button:hover {
    background-color: #c0613b;
  }
}

@media (min-width: 600px) {
  .login__card {
    width: 400px;
    padding: 30px;
  }
}
</style>
