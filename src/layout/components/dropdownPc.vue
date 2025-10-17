<script setup lang="ts">
import arrow from "@/layout/icon/arrow.vue";
const props = defineProps([
  "menuList",
  "checkExpand",
  "cancelCheckExpand",
  "handelPush",
]);
const checkExpand = props.checkExpand;
const cancelCheckExpand = props.cancelCheckExpand;
const handelPush = props.handelPush;

const handelCheck = (name: string) => {
  checkExpand(name);
};
</script>

<template>
  <div class="flex-row text-white flex ml-8 text-xl">
    <div class="flex flex-row items-center leading-10 pr-4 relative cursor-pointer nr:pr-6 lg:pr-8"
      v-for="item in menuList" @click="item.isExpand !== '' ? handelCheck(item.name) : handelPush(item)">
      <a-trigger trigger="click" :unmount-on-close="false" @hide="cancelCheckExpand(item.name)">
        <div class="w-full flex flex-row justify-between items-center mo:justify-normal">
          <span>{{ item.label }}</span>
          <arrow class="transition-all" :class="item.isExpand ? 'rotate-90' : ''" />
        </div>
        <template #content>
          <div class="bg-white w-max transition-all duration-200 rounded-xl shadow-lg divide-y py-2"
            v-if="item.isExpand" :class="item.isExpand ? `opacity-100` : 'opacity-0'">
            <div class="self-start cursor-pointer overflow-hidden p-3 hover-underline hover:bg-blue-100"
              v-for="item1 in item.children" @click="handelPush(item1)">
              <p class="text-gray-500 text-xs">{{ item1.label }}</p>
              <p class="text-[#1f2d41] text-sm">{{ item1.slogan }}</p>
            </div>
          </div>
        </template>
      </a-trigger>
    </div>
  </div>
</template>

<style scoped>
.hover-underline:hover p {
  text-decoration-line: underline;
}
</style>
