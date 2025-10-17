<script setup lang="ts">
import orangeHeader from "./components/orangeHeader.vue";
import orangeFooter from "./components/orangeFooter.vue";

</script>

<template>
  <orange-header />
  <router-view v-slot="{ Component, route }">
    <transition name="animation" mode="out-in">
      <component :is="Component" :key="route.path" />
    </transition>
  </router-view>
  <orange-footer />
</template>

<style scoped>
.animation-enter-from,
.animation-leave-to {
  transform: translateY(-200px);
  opacity: 0;
}

.animation-enter-to,
.animation-leave-from {
  opacity: 1;
}

.animation-enter-active {
  transition: all 0.4s ease;
}

.animation-leave-active {
  transition: all 0.3s cubic-bezier(0.8, 0.4, 0.4, 1);
}</style>
