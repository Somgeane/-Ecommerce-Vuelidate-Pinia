<script lang="ts">
import type { Product } from '../models/Product'

import Card from 'primevue/card'
import Button from 'primevue/button'

export default {
  components: {
    Card,
    Button
  },

  props: {
    product: {
      type: Object as () => Product,
      required: true
    }
  },

  emits: ['add-to-cart']
}
</script>

<template>
  <Card class="shadow-lg rounded-xl">
    <template #title>
      {{ product.name }}
    </template>

    <template #content>
      <div class="space-y-2">

        <p>
          Categoria:
          {{ product.category.title }}
        </p>

        <p class="font-bold text-lg">
          R$ {{ product.price }}
        </p>

        <Button
          label="Adicionar"
          icon="pi pi-shopping-cart"
          @click="$emit('add-to-cart', product)"
        />

      </div>
    </template>
  </Card>
</template>