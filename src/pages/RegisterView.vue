<script lang="ts">
import Card from "primevue/card";
import InputText from "primevue/inputtext";
import Password from "primevue/password";
import Button from "primevue/button";

import useVuelidate from "@vuelidate/core";

import {
  required,
  email,
  minLength,
} from "@vuelidate/validators";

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
      name: "",
      email: "",
      password: "",
      confirmPassword: "",

      authStore: useAuthStore(),
    };
  },

  validations() {
    return {
      name: {
        required,
      },

      email: {
        required,
        email,
      },

      password: {
        required,
        minLength: minLength(6),
      },

      confirmPassword: {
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
    async handleRegister() {
      const valid = await this.v$.$validate();

      if (!valid) return;

      if (this.password !== this.confirmPassword) {
        alert("As senhas não coincidem");
        return;
      }

      await this.authStore.register(
        this.name,
        this.email,
        this.password
      );

      this.$router.push("/");
    },
  },
};
</script>

<template>
  <div class="flex justify-center items-center min-h-screen">
    <Card class="w-full max-w-md">
      <template #title>
        Criar Conta
      </template>

      <template #content>
        <div class="flex flex-col gap-4">

          <div>
            <InputText
              v-model="name"
              placeholder="Nome"
              class="w-full"
            />

            <small
              v-if="v$.name.$error"
              class="text-red-500"
            >
              Nome obrigatório
            </small>
          </div>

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
              toggleMask
              :feedback="false"
            />

            <small
              v-if="v$.password.$error"
              class="text-red-500"
            >
              Senha deve ter pelo menos 6 caracteres
            </small>
          </div>

          <div>
            <Password
              v-model="confirmPassword"
              toggleMask
              :feedback="false"
            />

            <small
              v-if="v$.confirmPassword.$error"
              class="text-red-500"
            >
              Confirmação de senha obrigatória
            </small>
          </div>

          <Button
            label="Registrar"
            icon="pi pi-user-plus"
            :loading="authStore.loading"
            @click="handleRegister"
          />

          <RouterLink
            to="/login"
            class="text-center text-blue-500"
          >
            Já tenho conta
          </RouterLink>

        </div>
      </template>
    </Card>
  </div>
</template>