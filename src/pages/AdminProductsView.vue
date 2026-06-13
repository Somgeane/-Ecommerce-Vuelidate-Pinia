<script lang="ts">
export default {
  data() {
    return {
      products: [
        {
          id: 1,
          name: 'Camiseta',
          price: 50
        },
        {
          id: 2,
          name: 'Calça',
          price: 120
        }
      ]
    }
  }
}
</script>

<template>
  <div>

    <h2 class="text-2xl font-bold mb-4">
      Lista de Produtos
    </h2>

    <table class="border w-full bg-white">

      <thead>
        <tr>
          <th class="border p-2">ID</th>
          <th class="border p-2">Nome</th>
          <th class="border p-2">Preço</th>
        </tr>
      </thead>

      <tbody>

        <tr
          v-for="product in products"
          :key="product.id"
        >
          <td class="border p-2">
            {{ product.id }}
          </td>

          <td class="border p-2">
            {{ product.name }}
          </td>

          <td class="border p-2">
            R$ {{ product.price }}
          </td>
        </tr>

      </tbody>

    </table>

  </div>
</template>