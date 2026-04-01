import { createStore } from 'vuex'
import productos from './modules/productos.js'
import filtros from './modules/filtros.js'
import favoritos from './modules/favoritos.js'

export default createStore({
  modules: {
    productos,
    filtros,
    favoritos
  }
})
