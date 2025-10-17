<script setup lang="ts">
import orangeStudio2png from '@/assets/logo/orangeStudio2png.png';
defineProps(['slogan']);
</script>

<template>
  <div>
    <div class="top-bg pt-[5rem] pb-[8rem] relative">
      <div class="max-w-[1140px] mx-[auto]">
        <div class="pt-[5rem] mx-[auto] flex items-center mo:px-[3rem] px-[1rem] flex-col mo:flex-row">
          <div class="text-white mo:pt-4 md:text-[42px] text-xl font-medium leading-[1.2] flex-1">
            <div v-html="slogan"></div>
          </div>
          <div class="mo:max-w-[50%] max-w-full flex-1">
            <img :src="orangeStudio2png">
          </div>
        </div>
      </div>
      <div class="text-white absolute bottom-0 w-full h-[3rem]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144.54 17.34" preserveAspectRatio="none" fill="currentColor"
          class="h-[3rem] w-full">
          <path d="M144.54,17.34H0V0H144.54ZM0,0S32.36,17.34,72.27,17.34,144.54,0,144.54,0"></path>
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-bg {
  background-image: linear-gradient(133deg,#ffd400,#50c400);
}
</style>