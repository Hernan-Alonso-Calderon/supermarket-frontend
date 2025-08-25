import api from '../../libs/axios'
import type { IProduct } from '@/types/product'
import type { ActionContext } from 'vuex'

export interface ProductsState {
  products: IProduct[]
  isLoading: boolean
}

type ProductsActionContext = ActionContext<ProductsState, unknown>

const productsModule = {
  namespaced: true,
  state(): ProductsState {
    return {
      products: [],
      isLoading: false,
    }
  },
  mutations: {
    SET_PRODUCTS(state: ProductsState, products: IProduct[]) {
      state.products = products
    },
    SET_LOADING(state: ProductsState, isLoading: boolean) {
      state.isLoading = isLoading
    },
  },
  actions: {
    async fetchProducts({ commit, state }: ProductsActionContext) {
      if (state.products.length > 0) return
      if (state.isLoading) return
      commit('SET_LOADING', true)
      try {
        const response: IProduct[] = await api.get('/products')
        commit('SET_PRODUCTS', response)
      } catch (error) {
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },
  },
  getters: {
    isLoading: (state: ProductsState) => state.isLoading,
    products: (state: ProductsState) => state.products,
    productById: (state: ProductsState) => (id: number) => {
      return state.products.find((product) => product.id === id)
    },
  },
}

export default productsModule
