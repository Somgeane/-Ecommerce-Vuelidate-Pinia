<script lang="ts">
import Card from "primevue/card";
import InputText from "primevue/inputtext";
import Password from "primevue/password";
import Button from "primevue/button";

import useVuelidate from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";

import { useAuthStore } from "../stores/auth";

export default {
  components: {
    Card,
    InputText,
    Password,
    Button,
  },

  data() {
    return {
      email: "",
      password: "",
      authStore: useAuthStore(),
    };
  },

  validations() {
    return {
      email: {
        required,
        email,
      },
      password: {
        required,
      },
    };
  },

  setup() {
    return {
      v$: useVuelidate(),
    };
  },

  methods: {
    async handleLogin() {
      const valid = await this.v$.$validate();

      if (!valid) return;

      await this.authStore.login(
        this.email,
        this.password
      );

      const redirect = this.$route.query.redirect as string;

      if (redirect) {
        this.$router.push(redirect);
      } else {
        this.$router.push("/");
      }
    },
  },
};
</script>

<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-50">
    <Card class="w-full max-w-md">
      <template #title>
        Login
      </template>

      <template #content>
        <div class="flex flex-col gap-4">
          <div>
            <InputText
              v-model="email"
              placeholder="E-mail"
              class="w-full"
            />

            <small
              v-if="v$.email.$error"
              class="text-red-500"
            >
              E-mail inválido
            </small>
          </div>

          <div>
            <Password
              v-model="password"
              placeholder="Senha"
              toggleMask
              :feedback="false"
              class="w-full"
            />

            <small
              v-if="v$.password.$error"
              class="text-red-500"
            >
              Senha obrigatória
            </small>
          </div>

          <Button
            label="Entrar"
            icon="pi pi-sign-in"
            :loading="authStore.loading"
            @click="handleLogin"
          />

          <RouterLink
            to="/register"
            class="text-center text-blue-500"
          >
            Criar Conta
          </RouterLink>
        </div>
      </template>
    </Card>
  </div>
</template>