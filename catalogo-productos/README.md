# Catálogo de Productos - Vue 3 + Vuetify

Proyecto desarrollado como parte del módulo **Librerías y Frameworks Complementarios**.  
La aplicación implementa un catálogo de productos utilizando **Vue 3**, **Vue Router**, **Vuex**, **Vuetify**, **Jest** y **Cypress**, siguiendo buenas prácticas de arquitectura por componentes y pruebas automatizadas.

---

# Tecnologías utilizadas

**Vue 3**
**Vue Router**
**Vuex**
**Vuetify 3**
**Jest + Vue Test Utils** (pruebas unitarias)
**Cypress** (pruebas end-to-end)

Estas herramientas permiten desarrollar una aplicación moderna con **interfaz profesional, estado centralizado y pruebas automatizadas**.

---

# Pasos previos:

1 Crear proyecto con Vue CLI para crear la base estructural de la SPA:
vue create catalogo-productos

2 Seleccionar las opciones Vue 3, Babel, Router y Linter para instalar en el proyecto.

3. Entrar al proyecto: 
cd catalogo-productos.


# Instalación del proyecto

1️ Clonar el repositorio o descargar el proyecto.

2️ Instalar dependencias:

```bash
npm install

---

# Ejecutar la aplicación
npm run serve

La aplicación se ejecutará en: http://localhost:8080

Desde ahí se puede visualizar el catálogo de productos, aplicar filtros por categoría y observar el diseño responsive.


---

# Ejecutar pruebas unitarias

npm run test:unit

Las pruebas unitarias verifican el correcto funcionamiento de los componentes principales, como:

renderizado de productos

visualización de información

comportamiento básico del catálogo



---

Ejecutar pruebas end-to-end

Abrir Cypress:

npx cypress open

Las pruebas E2E simulan el comportamiento real de un usuario:

carga del catálogo

visualización de productos

uso del filtro por categoría



---

Arquitectura del proyecto

El proyecto sigue una arquitectura basada en componentes reutilizables, lo que facilita la escalabilidad y mantenimiento.

src/
 ├ components/
 │   ├ HeaderView.vue
 │   ├ FooterView.vue
 │   ├ ProductCard.vue
 │   └ ProductList.vue
 │
 ├ views/
 │   ├ HomeView.vue
 │   └ AboutView.vue
 │
 ├ router/
 │   └ index.js
 │
 ├ store/
 │   ├ index.js
 │   └ modules/
 │
 ├ plugins/
 │   └ vuetify.js
 │
 └ assets/
     └ products/

Componentes principales

ProductList.vue
Gestiona la visualización del catálogo y el filtrado por categoría.

ProductCard.vue
Representa cada producto de forma individual mediante tarjetas Vuetify.

HeaderView.vue / FooterView.vue
Componentes reutilizables para la estructura de la aplicación.


---

Gestión de estado global

Se utiliza Vuex para centralizar el estado de la aplicación.

Esto permite:

manejar productos desde un único lugar

mantener consistencia entre componentes

escalar el proyecto agregando nuevas funcionalidades


Ejemplo de responsabilidades del store:

obtener productos

almacenar productos

exponer getters para filtrado



---

Librería UI: Vuetify

Se utiliza Vuetify 3 para proporcionar una interfaz moderna basada en Material Design.

Beneficios:

componentes listos para producción

diseño responsive integrado

consistencia visual

reducción de CSS manual


Componentes utilizados:

v-container

v-row

v-col

v-card

v-img

v-btn

v-select


El layout responsive se logra con:

cols="12"
sm="6"
md="4"

Esto permite que el catálogo se adapte automáticamente a diferentes tamaños de pantalla.


---

Integración de datos

Los productos se cargan desde un dataset local.

Esto se implementó como alternativa a una API externa para asegurar que:

la aplicación funcione sin dependencia de servicios externos

las pruebas automatizadas sean consistentes

la entrega sea estable incluso si la API no está disponible


Cada producto contiene:

id

título

precio

categoría

imagen



---

Diseño responsive

El catálogo utiliza el sistema de grid de Vuetify para adaptarse a diferentes dispositivos:

Desktop: 3 productos por fila

Tablet: 2 productos por fila

Mobile: 1 producto por fila


Esto mejora la experiencia de usuario y mantiene consistencia visual.


---

Estrategia de pruebas

El proyecto incluye dos tipos de pruebas:

Pruebas unitarias

Realizadas con Jest + Vue Test Utils.

Validan:

renderizado de componentes

visualización de información

comportamiento básico de componentes aislados


Pruebas end-to-end

Realizadas con Cypress.

Simulan:

navegación del usuario

interacción con filtros

carga de productos


Esto asegura que la aplicación funcione correctamente desde la perspectiva del usuario final.


---

Conclusión

El proyecto implementa una arquitectura moderna basada en:

componentes reutilizables

gestión centralizada de estado

interfaz profesional con Vuetify

pruebas automatizadas


Estas prácticas permiten desarrollar aplicaciones escalables, mantenibles y robustas dentro del ecosistema Vue.