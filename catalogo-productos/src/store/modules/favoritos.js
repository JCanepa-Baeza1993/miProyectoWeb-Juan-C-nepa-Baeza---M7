export default {
  namespaced: true,

  state: () => ({
    favoritos: []
  }),

  mutations: {
    AGREGAR_FAVORITO (state, producto) {
      state.favoritos.push(producto)
    },

    ELIMINAR_FAVORITO (state, id) {
      state.favoritos = state.favoritos.filter(
        p => p.id !== id
      )
    }
  },

  getters: {
    favoritos: state => state.favoritos
  }
}
