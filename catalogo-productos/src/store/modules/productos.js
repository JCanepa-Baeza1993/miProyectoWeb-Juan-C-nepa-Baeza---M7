import axios from 'axios'

export default {
  namespaced: true,

  state: () => ({
    productos: [],
    loading: false,
    error: false
  }),

  mutations: {
    SET_PRODUCTOS (state, productos) {
      state.productos = productos
    },

    SET_LOADING (state, value) {
      state.loading = value
    },

    SET_ERROR (state, value) {
      state.error = value
    }
  },

  actions: {
    async obtenerProductos ({ commit }) {

      commit('SET_LOADING', true)
      commit('SET_ERROR', false)

      try {

        const res = await axios.get('https://fakestoreapi.com/products')

        commit('SET_PRODUCTOS', res.data)

      } catch (error) {

        // FALLBACK LOCAL SI LA API FALLA
        commit('SET_PRODUCTOS', [
          {
            id: 1,
            title: 'Laptop',
            price: 1200,
            category: 'electronics',
            image: require('@/assets/products/laptop.jpg')
          },
          {
            id: 2,
            title: 'Polera',
            price: 25,
            category: "men's clothing",
            image: require('@/assets/products/polera.jpg')
          },
          {
            id: 3,
            title: 'Anillo',
            price: 300,
            category: 'jewelery',
            image: require('@/assets/products/anillo.jpg')
          },
          {
            id: 4,
            title: 'Audífonos',
            price: 80,
            category: 'electronics',
            image: require('@/assets/products/audifonos.jpg')
          },
          {
            id: 5,
            title: 'Chaqueta',
            price: 90,
            category: "men's clothing",
            image: require('@/assets/products/chaqueta.jpg')
          },
          {
            id: 6,
            title: 'Collar',
            price: 150,
            category: 'jewelery',
            image: require('@/assets/products/collar.jpg')
          }
        ])

      } finally {

        commit('SET_LOADING', false)

      }

    }
  },

  getters: {

    productos: state => state.productos,

    productosFiltrados: (state, getters, rootState) => {

      const categoria = rootState.filtros.categoria

      if (!categoria) {
        return state.productos
      }

      return state.productos.filter(
        p => p.category === categoria
      )

    }

  }

}