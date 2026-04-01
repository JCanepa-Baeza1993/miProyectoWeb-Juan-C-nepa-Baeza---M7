<template>
    <v-card class="card mx-auto" max-width="300">

        <v-img
          :src="product.image"
          height="200"
          contain
        ></v-img>

        <v-card-title>
            {{ product.title }}
        </v-card-title>

        <v-card-subtitle>
            ${{ product.price }}
        </v-card-subtitle>

        <v-card-actions>
            <v-btn color="primary">
                Ver producto
            </v-btn>
        </v-card-actions>

    </v-card>

</template>

<script>
export default {
    name: 'ProductCard',
    props: {
        product: Object
    }
}
</script>

<style>
.card {
    transition: transform 0.2s;
}

.card:hover {
    transform: scale(1.03);
}
</style>