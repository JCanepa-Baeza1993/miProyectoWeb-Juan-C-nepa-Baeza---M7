<template>
  <v-app>

    <div id="app">
      <HeaderView />

      <v-container class="text-center mt-4">
        <v-btn @click="toggleTheme" prepend-icon="mdi-theme-light-dark">
          Cambiar tema
        </v-btn>
      </v-container>

      <main>
        <router-view />
      </main>

      <FooterView />

    </div>

  </v-app>
</template>

<script>
import HeaderView from './components/HeaderView.vue'
import FooterView from './components/FooterView.vue'
import { useTheme } from 'vuetify'

export default {
  name: 'App',

  components: {
    HeaderView,
    FooterView
  },

  setup () {

    const theme = useTheme()

    const toggleTheme = () => {
      theme.change(
        theme.global.current.value.dark ? 'light' : 'dark'
      )
    }

    return { toggleTheme }
  }
}

</script>

<style>
body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
}
</style>