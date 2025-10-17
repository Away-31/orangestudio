<!-- <script setup lang="ts">
import { ref } from 'vue';

const news = ref([
  {
    time: '2022-11-18 14:44',
    title: '电脑义诊',
    link: 'https://mp.weixin.qq.com/s/xw3FPnJpl4vdjYGyipdvnQ'
  },
  {
    time: '2023-03-19 20:46',
    title: '你好，新学期！',
    link: 'https://mp.weixin.qq.com/s/atsjncDM_XIxDv0sy3N9Qw'
  },
  {
    time: '2023-04-11 16:10',
    title: '走进济南超算，感受超级算力',
    link: 'https://mp.weixin.qq.com/s/HPXCURsfuQeIr1S5R--V5g'
  },
]);

const share = ref([
  {
    time: '2023/03/26',
    title: '手把手教你0成本上线自己的博客',
    link: 'https://rooon-k.top/blogs/2023/shoubashoujiaoni0chengbenshangxianzijideboke.html'
  },
  {
    time: '2023/8/30',
    title: '计算机网络01：概述',
    link: 'https://blog.seadraw.top/2023/08/30/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BD%91%E7%BB%9C%E7%AC%AC%E4%B8%80%E7%AB%A0/'
  },
]);


</script>

<template>
  <div class="mt-2 border-t-2 flex mo:flex-row flex-col justify-center pb-16">
    <div class="flex flex-col flex-1">
      <div class="p-3 text-base border-b-2 text-center font-bold">橙果新闻</div>
      <div class="border-b-2 p-2 text-sm hover:bg-[rgba(227,230,236,.45)] h-10 truncate" v-for="item in news">
        <span class="mr-4">{{ item.time }}</span>
        <a :href="item.link" target="_blank" class="text-blue-500" :title="item.title">{{ item.title }}</a>
      </div>
    </div>
    <div class="flex flex-col flex-1">
      <div class="p-3 text-base border-b-2 text-center font-bold">技术分享</div>
      <div class="border-b-2 p-2 text-sm hover:bg-[rgba(227,230,236,.45)] h-10 truncate" v-for="item in share">
        <span class="mr-4">{{ item.time }}</span>
        <a :href="item.link" target="_blank" class="text-blue-500" :title="item.title">{{ item.title }}</a>
      </div>
    </div>
  </div>
</template> -->
