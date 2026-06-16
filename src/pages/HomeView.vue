<script lang="ts">
import Card from "primevue/card";
import Button from "primevue/button";

import type { Product } from "../models/Product";
import { Cart } from "../models/Cart";
import camisetaImg from "../assets/camiseta.jpg";
import calcaImg from "../assets/calca.jpg";

export default {
  components: {
    Card,
    Button,
  },

  data() {
    return {
      cart: new Cart(),

      products: [
        {
          id: 1,
          name: "Camiseta",
          price: 50,
          image: camisetaImg,
          category: {
            id: 1,
            title: "Roupas",
          },
        },

        {
          id: 2,
          name: "Calça",
          price: 120,
          image: calcaImg,
          category: {
            id: 1,
            title: "Roupas",
          },
        },
      ] as Product[],
    };
  },

  methods: {
    addToCart(product: Product) {
      this.cart.addItem(product);
      this.$forceUpdate();
    },
  },
};
</script>

<template>
  <div class="p-6">
    <h1 class="text-4xl font-bold mb-6">
      E-commerce
    </h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card
        v-for="product in products"
        :key="product.id"
      >
        <template #title>
          {{ product.name }}
        </template>

        <template #content>
          <img
            :src="product.image"
            :alt="product.name"
            class="w-full h-56 object-cover rounded mb-4"
          />

          <p>
            Categoria:
            {{ product.category.title }}
          </p>

          <p class="font-bold my-3">
            R$ {{ product.price }}
          </p>

          <RouterLink :to="`/product/${product.id}`">
            <Button
              label="Ver Detalhes"
              class="mr-2"
            />
          </RouterLink>

          <Button
            label="Adicionar"
            @click="addToCart(product)"
          />
        </template>
      </Card>
    </div>

    <Card class="mt-8">
      <template #title>
        Carrinho
      </template>

      <template #content>
        <p>
          Total de itens:
          {{ cart.getTotalItems() }}
        </p>

        <p>
          Preço Final:
          R$ {{ cart.getFinalPrice() }}
        </p>

        <ul class="mt-4">
          <li
            v-for="item in cart.items"
            :key="item.product.id"
          >
            {{ item.product.name }}
            x
            {{ item.quantity }}
          </li>
        </ul>
      </template>
    </Card>
  </div>
</template>