<script setup lang="ts">
import bgUrl from '@/assets/index/img1.png';
</script>

<template>
  <div class="relative">
    <div class="px-16 max-w-[720px] md:max-w-[1140px] mx-[auto]">
      <div class="mt-[5rem] mb-10">
        <div class="flex justify-center text-4xl">
          <h2 class="border-b-2 border-black p-6">关于我们</h2>
        </div>
      </div>
      <div class="text-[#687281] space-y-4 mb-4 font-normal text-base">
        <p>橙果工作室是隶属于学校网络信息中心的一个学生组织, 正式成立于2015年, 为学校“十大骨干名品工作室”之一。</p>
        <p>我们主要负责OS平台和学校官网的日常维护工作, 承担网络信息中心、学校的项目开发任务。我们拥有自己的官网和超算服务器, 以及依靠于飞书平台的云空间, 每学期在学校举办电脑义诊活动,
          还有专门的团队进行大数据方向的学习交流。工作室力争为对计算机感兴趣的同学提供更好的的学习平台。</p>
        <p>我们有全年开放的空调自习室, 独立的办公室和研发小屋, 设施齐全的会议室, 能保证成员拥有舒适的学习氛围和工作环境。</p>
        <p>这里气氛轻松愉悦, 欢乐又不失硬核。这里有前端开发手到擒来的学长; 有后端开发易如反掌的大神; 有对计算机硬件和维护维修了如指掌的大佬</p>
        <p>这里是技术宅的聚集地, 这里是梦想家的启航点, 这里没有阶级之分, 这里只有实力至上, 我们带你从基础到精通, 从小白到大神！</p>
      </div>
      <div class="mb-[6rem]">
        <img :src="bgUrl">
      </div>
    </div>
    <div class="text-[#eff3f9] absolute bottom-[-6rem] w-full h-[3rem]">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144.54 17.34" preserveAspectRatio="none" fill="currentColor"
        class="h-[3rem] w-full">
        <path d="M144.54,17.34H0V0H144.54ZM0,0S32.36,17.34,72.27,17.34,144.54,0,144.54,0"></path>
      </svg>
    </div>
  </div>
</template>