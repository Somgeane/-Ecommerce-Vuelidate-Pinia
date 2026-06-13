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
          label: 'Home',
          to: '/'
        },
        {
          label: 'Checkout',
          to: '/checkout'
        }
      ]
    }
  }
}
</script>

<template>

  <div>

    <Menubar :model="items">

      <template #item="{ item }">

        <router-link
          :to="item.to"
          class="p-3 block"
        >
          {{ item.label }}
        </router-link>

      </template>

    </Menubar>

    <div class="p-6">
      <router-view />
    </div>

  </div>

</template>