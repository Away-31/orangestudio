<script setup lang="ts">
import arrow from '@/layout/icon/arrow.vue'
const props = defineProps(['menuList', 'checkExpand', 'handelPush'])
const checkExpand = props.checkExpand;
const handelPush = props.handelPush;

const handelCheck = (name: string) => {
  checkExpand(name);
}

</script>

<template>
  <div class="
    flex-col text-white flex mb-5 text-xl 
    mo:flex-row mo:mb-0">
    <div class="flex flex-col items-center leading-10" v-for="item in menuList"
      @click="item.isExpand !== '' ? (handelCheck(item.name)) : handelPush(item)">
      <div class="w-full flex flex-row justify-between items-center mo:justify-normal">
        <span>{{ item.label }}</span>
        <arrow class="transition-all" :class="item.isExpand ? 'rotate-90' : ''" />
      </div>
      <div class="transition-all self-start ml-6 cursor-pointer overflow-hidden"
        :class="item.isExpand ? `max-h-[${String(menuList.length * 10)}rem]` : 'max-h-0'" v-for="item1 in item.children"
        @click="handelPush(item1)">
        <div>
          <p class="text-gray-400 text-lg">{{ item1.label }}</p>
          <p class="text-slate-300 text-xl">{{ item1.slogan }}</p>
        </div>
      </div>
    </div>
  </div>
</template>