import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../pages/HomeView.vue";
import ProductDetailsView from "../pages/ProductDetailsView.vue";
import CheckoutView from "../pages/CheckoutView.vue";

import LoginView from "../pages/LoginView.vue";
import RegisterView from "../pages/RegisterView.vue";

import ConsumerLayout from "../layouts/ConsumerLayout.vue";

import AdminLayout from "../layouts/AdminLayout.vue";
import AdminProductsView from "../pages/AdminProductsView.vue";
import AdminReportsView from "../pages/AdminReportsView.vue";

import { useAuthStore } from "../stores/auth";

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: "/",
      component: ConsumerLayout,

      children: [
        {
          path: "",
          component: HomeView,
        },
        {
          path: "product/:id",
          component: ProductDetailsView,
        },
        {
          path: "checkout",
          component: CheckoutView,
          meta: {
            requiresAuth: true,
          },
        },
      ],
    },

    {
      path: "/login",
      component: LoginView,
    },

    {
      path: "/register",
      component: RegisterView,
    },

    {
      path: "/admin",
      component: AdminLayout,
      meta: {
        requiresAdmin: true,
      },

      children: [
        {
          path: "products",
          component: AdminProductsView,
        },
        {
          path: "reports",
          component: AdminReportsView,
        },
      ],
    },
  ],
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({
      path: "/login",
      query: {
        redirect: to.fullPath,
      },
    });
    return;
  }

  if (to.meta.requiresAdmin && authStore.user !== "admin@admin.com") {
    next("/");
    return;
  }

  next();
});

export default router;
