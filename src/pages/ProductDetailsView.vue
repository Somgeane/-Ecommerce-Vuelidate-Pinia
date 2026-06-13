<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>

  <div class="p-6">

    <h1 class="text-3xl font-bold">
      Produto {{ route.params.id }}
    </h1>

    <RouterLink to="/">
      Voltar
    </RouterLink>

  </div>

</template>