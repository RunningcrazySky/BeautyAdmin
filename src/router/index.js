import { createRouter, createWebHistory } from "vue-router";
// 保持主页、登录和注册页面为直接导入
import HomePage from "../views/HomePage.vue";
import LoginPage from "../views/LoginPage.vue";
import RegisterPage from "../views/RegisterPage.vue";

const routes = [
  {
    path: "/login",
    name: "Login",
    component: LoginPage,
    meta: {
      requiresAuth: false,
    },
  },
  {
    path: "/register",
    name: "Register",
    component: RegisterPage,
    meta: {
      requiresAuth: false,
    },
  },
  {
    path: "/",
    name: "Home",
    component: HomePage,
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: "/customer-manage",
    name: "CustomerManage",
    component: () =>
      import(
        /* webpackChunkName: "customer-manage" */ "../views/CustomerManage.vue"
      ),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: "/product-manage",
    name: "ProductManage",
    component: () =>
      import(
        /* webpackChunkName: "product-manage" */ "../views/ProductManage.vue"
      ),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: "/order-manage",
    name: "OrderManage",
    component: () =>
      import(/* webpackChunkName: "order-manage" */ "../views/OrderManage.vue"),
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: "/excel-import-export",
    name: "ExcelImportExport",
    component: () =>
      import(
        /* webpackChunkName: "excel-import-export" */ "../views/ExcelImportExport.vue"
      ),
    meta: {
      requiresAuth: true,
    },
  },
  // 404页面
  {
    path: "/:pathMatch(.*)*",
    redirect: "/login",
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

// 路由守卫
router.beforeEach((to, from, next) => {
  // 如果不需要认证（登录和注册页面），直接放行
  if (!to.meta.requiresAuth) {
    next();
    return;
  }

  // 对于需要认证的页面，检查是否有token
  const isLogin = !!localStorage.getItem("token");
  if (isLogin) {
    // 有token，允许访问
    next();
  } else {
    // 没有token，跳转到登录页面
    next({ name: "Login" });
  }
});

export default router;
