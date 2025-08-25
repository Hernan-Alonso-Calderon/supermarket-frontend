import api from '../../libs/axios'
import type { IResponseAuthToken, ICredentials } from '@/types/authentication'
import type { ActionContext } from 'vuex'

export interface AuthState {
  isLoggedIn: boolean
  token: string | null
  isLoading: boolean
}

type AuthActionContext = ActionContext<AuthState, unknown>

const authModule = {
  namespaced: true,
  state(): AuthState {
    return {
      isLoggedIn: false,
      token: localStorage.getItem('auth_token') || null,
      isLoading: false,
    }
  },
  mutations: {
    SET_LOGIN_STATUS(state: AuthState, status: boolean) {
      state.isLoggedIn = status
    },
    SET_TOKEN(state: AuthState, token: string) {
      state.token = token
      localStorage.setItem('auth_token', token)
    },
    CLEAR_AUTH(state: AuthState) {
      state.isLoggedIn = false
      state.token = null
      localStorage.removeItem('auth_token')
    },
    SET_LOADING(state: AuthState, isLoading: boolean) {
      state.isLoading = isLoading
    },
  },
  actions: {
    async verifyLogin({ commit, state }: AuthActionContext) {
      if (!state.token) {
        commit('SET_LOGIN_STATUS', false)
        return false
      }
      if (state.isLoading) return
      commit('SET_LOADING', true)
      try {
        const res: IResponseAuthToken = await api.post('/refresh')
        const { token } = res
        commit('SET_TOKEN', token)
        commit('SET_LOGIN_STATUS', true)
        return true
      } catch (error) {
        commit('CLEAR_AUTH')
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async login({ commit }: AuthActionContext, credentials: ICredentials) {
      commit('SET_LOADING', true)
      try {
        const res: IResponseAuthToken = await api.post('/login', credentials)
        const { token } = res
        commit('SET_TOKEN', token)
        commit('SET_LOGIN_STATUS', true)
        return true
      } catch (error) {
        commit('CLEAR_AUTH')
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async logout({ commit }: AuthActionContext) {
      commit('SET_LOADING', true)
      try {
        await api.post('/logout')
      } catch (error) {
        throw error
      } finally {
        commit('CLEAR_AUTH')
        commit('SET_LOADING', false)
      }
    },
  },
  getters: {
    isAuthenticated: (state: AuthState) => state.isLoggedIn,
    isLoading: (state: AuthState) => state.isLoading,
    token: (state: AuthState) => state.token,
  },
}

export default authModule
