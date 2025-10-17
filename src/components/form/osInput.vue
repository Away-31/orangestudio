<script setup lang="ts">
import { ref } from 'vue';

defineProps(['val', 'placeholder', 'rules'])


const status = ref('normal');

</script>

<template>
  <div>
    <input type="text" :placeholder="placeholder" class="border border-[#e3e6ec] rounded-3xl p-4 leading-[1.5] h-[2.5rem]">
  </div>
</template>