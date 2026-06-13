<script lang="ts">
import Menubar from 'primevue/menubar'

export default {
  components: {
    Menubar
  },

  data() {
    return {
      items: [
        {
          label: 'Produtos',
          to: '/admin/products'
        },
        {
          label: 'Relatórios',
          to: '/admin/reports'
        }
      ]
    }
  }
}
</script>

<template>
  <div class="min-h-screen flex">

    <!-- Menu lateral -->
    <aside class="w-64 bg-gray-800 text-white p-4">

      <h2 class="text-2xl font-bold mb-6">
        Admin
      </h2>

      <ul class="space-y-4">
        <li>
          <RouterLink
            to="/admin/products"
            class="block hover:text-yellow-300"
          >
            Produtos
          </RouterLink>
        </li>

        <li>
          <RouterLink
            to="/admin/reports"
            class="block hover:text-yellow-300"
          >
            Relatórios
          </RouterLink>
        </li>
      </ul>

    </aside>

    <!-- Conteúdo -->
    <main class="flex-1 p-6 bg-gray-100">

      <h1 class="text-3xl font-bold mb-6">
        Dashboard Administrativo
      </h1>

      <router-view />

    </main>

  </div>
</template>