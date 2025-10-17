<script setup lang="ts">
import { ref } from 'vue';
import { footerList } from '@/types/menu'
import menuPush from '@/hooks/menuPush';

const footerList = ref<footerList[]>([
  {
    label: '网站导航',
    children: [
      {
        name: 'home',
        label: '主页',
        link: ''
      },
      {
        name: 'learningDepartment',
        label: '学习部',
        link: ''
      },
      {
        name: 'developDepartment',
        label: '开发部',
        link: ''
      },
      {
        name: 'affairsDepartment',
        label: '事务部',
        link: ''
      },

      {
        name: 'externalPropagandaDepartment',
        label: '外宣部',
        link: ''
      },
      {
        name: 'videoDepartment',
        label: '短视频组',
        link: ''
      },
      {
        name: 'fullStack',
        label: '全栈组',
        link: '',
      },
      {
        name: 'hardware',
        label: '硬件组',
        link: ''
      }, {
        name: 'embed',
        label: '嵌入式组',
        link: ''
      },
      {
        name: 'develop',
        label: '开发组',
        link: ''
      },
      {
        name: 'bigData',
        label: '大数据组',
        link: ''
      },

    ]
  },
  {
    label: '工作室风采',
    children: [
      {
        name: '',
        label: '选购推荐',
        link: ''
      },
      {
        name: '',
        label: '活动剪影',
        link: ''
      },
      {
        name: '',
        label: '橙果新闻',
        link: ''
      },
      {
        name: '',
        label: '技术分享',
        link: ''
      }
    ]
  },
  {
    label: '友情链接',
    children: [
      {
        name: '',
        label: '工大官网',
        link: 'https://www.qlu.edu.cn/'
      },
      {
        name: '',
        label: '工大教务系统',
        link: 'https://jw.qlu.edu.cn/'
      },
      {
        name: '',
        label: '工大教务处',
        link: 'https://jwc.qlu.edu.cn/'
      },
      {
        name: '',
        label: '数字工大',
        link: 'https://my.qlu.edu.cn/'
      },
      {
        name: '',
        label: '微软正版化',
        link: 'http://ms.qlu.edu.cn/'
      },
      {
        name: '',
        label: '校园邮箱',
        link: 'https://mail.qlu.edu.cn/'
      }
    ]
  },
  {
    label: '加入我们',
    children: [
      {
        name: 'join',
        label: '在线报名',
        link: ''
      },
      {
        name: 'joinSearch',
        label: '查询报名状态',
        link: ''
      }
    ]
  }
])

const year = new Date().getFullYear();

</script>

<template>
  <div>
    <div class="px-[3rem] mx-[1rem] flex justify-center mt-[5rem] mb-[2rem] border-t-2 pt-16">
      <div class="flex flex-row mo:justify-center flex-wrap">
        <div class="mo:w-[15%] mo:mr-[2rem] mb-[-4rem] mo:mb-0">
          <img src="../../assets/logo/logo3.png">
        </div>
        <div class="flex ml-[2rem] flex-col w-[30%] mo:w-[10%] mt-[2rem] mo:mt-0 mr-[3rem] mo:ml-0"
          v-for="item in footerList">
          <span class="text-xs text-[#a2acba] font-bold mb-4">{{ item.label }}</span>
          <ul class="flex flex-col text-[#a2acba] text-base" v-for="item1 in item.children">
            <li class="mb-1 cursor-pointer hover:underline" @click="menuPush(item1)">{{ item1.label }}</li>
          </ul>
        </div>
      </div>
    </div>
    <div
      class="flex mo:flex-row flex-col h-[5rem] w-[75%] mo:w-[90%] mx-[auto] justify-center mo:justify-between items-center border-t-[1px] text-[#a2acba]">
      <div class="flex flex-row flex-wrap justify-center">
        <p>
          Copyright © 2015-{{ year }}
        </p>
        <p>
          齐鲁工业大学网络信息中心橙果工作室
        </p>
      </div>
      <div>
        本站点由橙果工作室前端组提供技术支持
      </div>
    </div>
  </div>
</template>

<style scoped></style>
