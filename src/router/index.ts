import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "default",
      component: () => import("@/layout/default.vue"),
      redirect: "/home",
      children: [
        {
          path: "home",
          name: "home",
          component: () => import("@/views/home/index.vue"),
        },
        {
          path: "learningDepartment",
          name: "learningDepartment",
          meta: {
            d: "123123",
            //写关于组内的描述
          },
          component: () =>
            import("@/views/departments/learningDepartment/index.vue"),
        },
        {
          path: "videoDepartment",
          name: "videoDepartment",
          component: () => import("@/views/groups/videoDepartment/index.vue"),
        },
        {
          path: "affairsDepartment",
          name: "affairsDepartment",
          component: () =>
            import("@/views/departments/affairsDepartment/index.vue"),
        },
        {
          path: "developDepartment",
          name: "developDepartment",
          component: () =>
            import("@/views/departments/developDepartment/index.vue"),
        },
        {
          path: "externalPropagandaDepartment",
          name: "externalPropagandaDepartment",
          component: () =>
            import(
              "@/views/departments/externalPropagandaDepartment/index.vue"
            ),
        },
        {
          path: "fullStack",
          name: "fullStack",
          component: () => import("@/views/groups/fullStack/index.vue"),
        },
        {
          path: "hardware",
          name: "hardware",
          component: () => import("@/views/groups/hardware/index.vue"),
        },
        {
          path: "bigData",
          name: "bigData",
          component: () => import("@/views/groups/bigData/index.vue"),
        },
        {
          path: "develop",
          name: "develop",
          component: () => import("@/views/groups/develop/index.vue"),
        },
        {
          path: "embed",
          name: "embed",
          component: () => import("@/views/groups/embed/index.vue"),
        },
        {
          path: "join",
          name: "join",
          component: () => import("@/views/join/index.vue"),
        },
        {
          path: "joinSearch",
          name: "joinSearch",
          component: () => import("@/views/joinSearch/index.vue"),
        },
        {
          path: "computerFreeDiagnosisAppointment",
          name: "computerFreeDiagnosisAppointment",
          component: () =>
            import("@/views/computerFreeDiagnosis/appointment/index.vue"),
        },
        {
          path: "computerFreeDiagnosisSearch",
          name: "computerFreeDiagnosisSearch",
          component: () =>
            import("@/views/computerFreeDiagnosis/search/index.vue"),
        },
      ],
    },
  ],
});

export default router;
