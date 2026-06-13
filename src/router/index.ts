import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../pages/HomeView.vue";
import ProductDetailsView from "../pages/ProductDetailsView.vue";
import CheckoutView from "../pages/CheckoutView.vue";

import ConsumerLayout from "../layouts/ConsumerLayout.vue";

import AdminLayout from "../layouts/AdminLayout.vue";
import AdminProductsView from "../pages/AdminProductsView.vue";
import AdminReportsView from "../pages/AdminReportsView.vue";

const isAuthenticated = true;
const userRole = "ADMIN";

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
  if (to.meta.requiresAuth && !isAuthenticated) {
    next("/");
    return;
  }

  if (to.meta.requiresAdmin && userRole !== "ADMIN") {
    next("/");
    return;
  }

  next();
});

export default router;
