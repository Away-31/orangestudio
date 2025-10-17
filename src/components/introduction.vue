<script setup lang="ts">
defineProps(['title', 'paragraph', 'imgSrc']);
const getAssetsFile = (url: string) => {
 return new URL('/static' + url, import.meta.url).href
}
</script>

<template>
  <div class="mx-[auto] px-12 max-w-[1140px]">
    <div class="mt-16 rounded-md shadow-[0_0.15rem_1.75rem_0_rgba(31,45,65,.15)]">
      <div class="flex flex-col mo:flex-row justify-center overflow-hidden">
        <div class="flex-[5]">
          <img class="h-full object-cover" :src="getAssetsFile(imgSrc)">
        </div>
        <div class="flex-[7]">
          <div class="p-5">
            <div class="py-5">
              <div class="text-[1.75rem] mb-4">{{ title }}</div>
              <div v-html="paragraph" class="para"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.para :deep(p) {
  font-size: 1.2rem;
  text-indent: 2em;
  margin-bottom: 1rem;
  font-weight: 300;
  color: #687281;
}
</style>
