<template>
  <div class="container">
    <h2>Formulario de Registro</h2>

    <form @submit.prevent="enviarFormulario">

      <!-- Nombre -->
       <div>
        <label>Nombre:</label>
        <input type="text" v-model.trim="usuario.nombre" />
       </div>

       <!-- Email -->
        <div>
          <label>Email:</label>
          <input type="email" v-model="usuario.email" />
          <p v-if="!emailValido && usuario.email">
            El mail debe contener "@"
          </p>
        </div>

       <!-- Edad -->
        <div>
          <label>Edad:</label>
          <input type="number" v-model.number="usuario.edad" />
        </div>

       <!-- Contraseña -->
        <div>
          <label>Contraseña:</label>
          <input type="password" v-model="usuario.password" />
          <p v-if="passwordCorta">
            La contraseña debe tener al menos 6 caracteres
          </p>
        </div>

       <!-- Términos -->
        <div>
          <label>
            <input type="checkbox" v-model="usuario.terminos" />
            Acepto los términos
          </label>
        </div>

       <!-- Botón -->
        <button type="submit" :disabled="!formularioValido">
          Registrarse
        </button>

    </form>

    <!-- Mostrar datos ingresados -->
     <div v-if="enviado">
      <h3>Datos ingresados:</h3>
      <p><strong>Nombre:</strong> {{ usuario.nombre }}</p>
      <p><strong>Email:</strong> {{ usuario.email }}</p>
      <p><strong>Edad:</strong> {{ usuario.edad }}</p>
     </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      usuario: {
        nombre: "",
        email: "",
        edad: null,
        password: "",
        terminos: false
      },
      enviado: false
    }
  },
  computed: {
    passwordCorta() {
      return this.usuario.password.length > 0 && this.usuario.password.length < 6
    },
    emailValido() {
      return this.usuario.email.includes("@")
    },
    formularioValido() {
      return (
        this.usuario.nombre &&
        this.emailValido &&
        this.usuario.password.length >= 6 &&
        this.usuario.terminos
      )
    }
  },
  methods: {
    enviarFormulario() {
      if (this.formularioValido) {
        this.enviado = true
      }
    }
  }
}   
</script>

<style>
.container {
  max-width: 400px;
  margin: auto;
}

input {
  display: block;
  margin-bottom: 10px;
  padding: 5px;
  width: 100%;
}

p {
  color: red;
  font-size: 14px;
}
</style>
