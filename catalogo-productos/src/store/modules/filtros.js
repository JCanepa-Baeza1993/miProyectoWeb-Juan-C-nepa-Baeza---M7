export default {
  namespaced: true,

  state: () => ({
    categoria: ''
  }),

  mutations: {
    SET_CATEGORIA (state, categoria) {
      state.categoria = categoria
    }
  },

  getters: {
    categoria: state => state.categoria
  }
}
