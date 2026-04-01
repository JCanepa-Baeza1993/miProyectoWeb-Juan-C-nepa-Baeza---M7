<template>
  <div>

    <div class="filtro">
      <label>Filtrar por categoría:</label>

      <v-select
        label="Filtrar por categoría"
        :items="categorias"
        v-model="categoriaSeleccionada"
        clearable
      ></v-select>
    </div>

    <div v-if="loading">
      Cargando productos...
    </div>

    <div v-else-if="error">
      Error al cargar los productos.
    </div>

    <div v-else>

      <div v-if="productos.length === 0">
        No hay productos disponibles
      </div>

      <v-container v-else>
        <v-row>

          <v-col
            v-for="product in productosFiltrados"
            :key="product.id"
            cols="12"
            sm="6"
            md="4"
          >
            <ProductCard :product="product" />
          </v-col>

        </v-row>
      </v-container>

    </div>

  </div>
</template>

<script>
import ProductCard from './ProductCard.vue'

import laptop from '@/assets/products/laptop.jpg'
import polera from '@/assets/products/polera.jpg'
import anillo from '@/assets/products/anillo.jpg'
import audifonos from '@/assets/products/audifonos.jpg'
import chaqueta from '@/assets/products/chaqueta.jpg'
import collar from '@/assets/products/collar.jpg'

export default {

  name: 'ProductList',

  components: {
    ProductCard
  },

  data () {
    return {
      productos: [],
      categorias: [],
      categoriaSeleccionada: '',
      loading: false,
      error: false
    }
  },

  computed: {

    productosFiltrados () {

      if (!this.categoriaSeleccionada) {
        return this.productos
      }

      return this.productos.filter(
        p => p.category === this.categoriaSeleccionada
      )

    }

  },

  mounted () {

    this.loading = true

    try {

      this.productos = [
        {
          id: 1,
          title: 'Laptop',
          price: 1200,
          category: 'electronics',
          image: laptop
        },
        {
          id: 2,
          title: 'Polera',
          price: 25,
          category: "men's clothing",
          image: polera
        },
        {
          id: 3,
          title: 'Anillo',
          price: 300,
          category: 'jewelery',
          image: anillo
        },
        {
          id: 4,
          title: 'Audífonos',
          price: 80,
          category: 'electronics',
          image: audifonos
        },
        {
          id: 5,
          title: 'Chaqueta',
          price: 90,
          category: "men's clothing",
          image: chaqueta
        },
        {
          id: 6,
          title: 'Collar',
          price: 150,
          category: 'jewelery',
          image: collar
        }
      ]

      this.categorias = [
        'electronics',
        "men's clothing",
        'jewelery'
      ]

    } catch (e) {

      this.error = true

    } finally {

      this.loading = false

    }

  }

}
</script>

<style scoped>

.filtro {
  margin-bottom: 20px;
  text-align: center;
}

img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

</style>