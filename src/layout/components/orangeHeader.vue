<script setup lang="ts">
import { ref } from "vue";
import expand from "@/layout/icon/expand.vue";
import dropdownMobile from "@/layout/components/dropdownMobile.vue";
import dropdownPc from "@/layout/components/dropdownPc.vue";
import router from "@/router";
import { MenuList } from "@/types/menu";
import menuPush from "@/hooks/menuPush";


const menuList = ref<MenuList[]>([
  {
    name: "home",
    label: "官网主页",
    isExpand: "",
  },
  {
    name: "department",
    label: "工作部门",
    isExpand: false,
    children: [
      {
        name: "learningDepartment",
        label: "学习部",
        slogan: "指定学习计划/储备资源/培训基础/组织考核",
      },

      {
        name: "affairsDepartment",
        label: "事务部",
        slogan: "社团管理/策划活动/整理记录/协助服务",
      },
      {
        name: "externalPropagandaDepartment",
        label: "外宣部",
        slogan: "对外宣传/承办活动/外联商企/内联学校",
      },
      {
        name: "developDepartment",
        label: "开发部",
        slogan: "学习结合实践, 增长项目经验",
      }
    ],
  },
  {
    name: "group",
    label: "学习小组",
    isExpand: false,
    children: [
      {
        name: 'fullStack',
        label: '全栈组',
        slogan: '码出梦想，码出未来'
      },
      // {
      //   name: "web",
      //   label: "网站组",
      //   slogan: "于纷繁网站探寻前端无穷奥秘",
      // },
      // {
      //   name: "program",
      //   label: "程序设计组",
      //   slogan: "码出梦想, 码出未来",
      // },
      {
        name: "hardware",
        label: "硬件组",
        slogan: "我们可不仅仅是修电脑的",
      },
      {
        name: "bigData",
        label: "大数据组",
        slogan: "精于数据分析, 提前洞察先机",
      },
      {
        name: "embed",
        label: "嵌入式组",
        slogan: "用芯编织代码，让幻想的羽翼在现实世界翱翔",
      },
      {
        name: "videoDepartment",
        label: "短视频组",
        slogan: "制作宣传视频/宣传学校/视觉传播/剪辑精彩",
      },
      {
        name: "develop",
        label: "开发组",
        slogan: "学习结合实践, 增长项目经验",
      },
    ],
  },
  {
    name: "orangeInfra",
    label: "橙果基建",
    isExpand: false,
    children: [
      {
        name: "join",
        label: "在线报名",
        link: "",
      },
      {
        name: "joinSearch",
        label: "查询报名状态",
        link: "",
      },
      {
        name: "computerFreeDiagnosisAppointment",
        label: "电脑义诊预约",
        link: "",
      },
      {
        name: "computerFreeDiagnosisSearch",
        label: "电脑义诊查询",
        link: "",
      },
      {
        name: "orangeOA",
        label: "极橙大后台",
        link: "http://oa.orangestudio.cn",
      },
      {
        name: "orangeGitLab",
        label: "橙果gitlab",
        link: "https://gitlab.orangestudio.cn",
      },
    ],
  },
]);

const dropdownIsExpand = ref(false);

const checkExpand = (name: string) => {
  menuList.value.forEach((item) => {
    if (item.name === name) {
      item.isExpand = !item.isExpand;
    } else if (item.isExpand !== "") {
      item.isExpand = false;
    }
  });
};

const cancelCheckExpand = (name: string) => {
  menuList.value.forEach((item) => {
    if (item.isExpand !== "" && item.name === name) {
      item.isExpand = false;
    }
  });
};

const redirectHome = () => {
  router.push({ name: "home" });
};

const handelPush = (item: MenuList) => {
  menuPush(item);
  dropdownIsExpand.value = false;
};
</script>

<template>
  <div
    class="w-full bg-[#1f2d41] fixed flex flex-col items-center justify-between px-8 md:px-[1.5rem] lg:px-[8rem] xl:px-[14rem] z-10">
    <div class="w-full h-24 flex flex-row items-center justify-between">
      <div class="">
        <img src="../../assets/logo/logo1.png" class="h-20" @click="redirectHome" />
      </div>
      <div class="hidden mo:block items-center">
        <dropdown-pc :menuList="menuList" :checkExpand="checkExpand" :cancelCheckExpand="cancelCheckExpand"
          :handelPush="handelPush" />
      </div>
      <div class="mo:hidden">
        <expand @click="dropdownIsExpand = !dropdownIsExpand" />
      </div>
    </div>
    <div class="w-full mo:hidden transition-all duration-200 overflow-hidden"
      :class="dropdownIsExpand ? 'max-h-[30rem]' : 'max-h-0'">
      <dropdown-mobile :menuList="menuList" :checkExpand="checkExpand" :handelPush="handelPush" />
    </div>
  </div>
</template>

<style scoped></style>
