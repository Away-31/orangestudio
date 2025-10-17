<script setup lang="ts">
// import newAndShare from '@/views/home/components/newsAndShare.vue'
import dt1 from '@/assets/index/dt1.png'
</script>

<template>
  <div class="bg-[#eff3f9] relative">
    <div class="px-16 max-w-[720px] md:max-w-[1140px] mx-[auto] pt-1">
      <div class="mt-[5rem] mb-10">
        <div class="flex justify-center text-4xl">
          <h2 class="border-b-2 border-black p-6">橙果动态</h2>
        </div>
      </div>
      <div class="mb-[6rem]">
        <img :src="dt1">
      </div>
      <!-- <div class="mb-[6rem]">
        <new-and-share />
      </div> -->
    </div>
    <div class="text-white bg-[#eff3f9] absolute bottom-[-3rem] w-full h-[3rem]">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144.54 17.34" preserveAspectRatio="none" fill="currentColor"
        class="h-[3rem] w-full">
        <path d="M144.54,17.34H0V0H144.54ZM0,0S32.36,17.34,72.27,17.34,144.54,0,144.54,0"></path>
      </svg>
    </div>
  </div>
</template>
