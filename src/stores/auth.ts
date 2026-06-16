import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as string | null,
    token: null as string | null,
    isAuthenticated: false,
    loading: false,
  }),

  actions: {
    async login(email: string, password: string) {
      this.loading = true;

      await new Promise((resolve) => setTimeout(resolve, 1500));

      this.user = email;
      this.token = "fake-jwt-token";
      this.isAuthenticated = true;

      this.loading = false;
    },

    async register(name: string, email: string, password: string) {
      this.loading = true;

      await new Promise((resolve) => setTimeout(resolve, 1500));

      this.user = name;
      this.token = "fake-jwt-token";
      this.isAuthenticated = true;

      this.loading = false;
    },

    logout() {
      this.user = null;
      this.token = null;
      this.isAuthenticated = false;
    },
  },
});
