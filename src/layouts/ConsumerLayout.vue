<script lang="ts">
import Menubar from "primevue/menubar";
import Button from "primevue/button";

import { useAuthStore } from "../stores/auth";

export default {
  components: {
    Menubar,
    Button,
  },

  data() {
    return {
      authStore: useAuthStore(),

      items: [
        {
          label: "Home",
          to: "/",
        },
        {
          label: "Checkout",
          to: "/checkout",
        },
        {
          label: "Admin",
          to: "/admin/products",
        },
      ],
    };
  },

  methods: {
    logout() {
      this.authStore.logout();
      this.$router.push("/login");
    },
  },
};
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

      <template #end>
        <div class="flex items-center gap-3 pr-3">
          <span
            v-if="authStore.isAuthenticated"
            class="text-sm"
          >
            Logado: {{ authStore.user }}
          </span>

          <RouterLink
            v-if="!authStore.isAuthenticated"
            to="/login"
          >
            <Button
              label="Login"
              icon="pi pi-sign-in"
              size="small"
            />
          </RouterLink>

          <Button
            v-else
            label="Sair"
            icon="pi pi-sign-out"
            severity="danger"
            size="small"
            @click="logout"
          />
        </div>
      </template>
    </Menubar>

    <div class="p-6">
      <router-view />
    </div>
  </div>
</template>