<script setup lang="ts">
import top from '@/views/home/components/top.vue'
import about from '@/views/home/components/about.vue'
import information from '@/views/home/components/information.vue'
import dataOrange from '@/views/home/components/dataOrange.vue'
import { getWebsiteDate } from '@/api/content';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const slogan = `<h1>一群志同道合的人, </h1>
            <h1>聚在一起, </h1>
            <h1 class="hidden md:block">共同完成心中的梦想。</h1>
            <h1 class="md:hidden">共同完成心中的</h1>
            <h1 class="md:hidden">梦想。</h1>`
let da = ref();
const getAllData = async ()=>{
  const data = (await getWebsiteDate(1)).data;
  da.value = data;
}
getAllData();
const showDialog = ref(false);

// 检查当前路径是否为“橙果基建-电脑义诊报名”
onMounted(() => {
  // if (route.path === '/orange-fruit-infra/computer-diagnosis-enrollment') {
    showDialog.value = true;
  
});

// 关闭弹窗
const handleCloseDialog = () => {
  showDialog.value = false;
};
//播放
// const handlePlayVideo = (data) => {
//   videoUrl.value = data?.baseUrl;
// };
 
// //下载
// const handleDownload = (data) => {
//   window.open(data?.baseUrl, "_blank");
// };
</script>

<template>
  <div>

    <top :slogan="slogan" />

    <!-- <video
        ref="videoRef"
        :src="videoUrl"
        width="650"
        height="400"
        autoplay
        controls
        @timeupdate="handleTimeUpdate"
    ></video> -->
    <!-- 电脑义诊活动弹窗 -->
    <div v-if="showDialog" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div class="bg-white p-6 rounded-lg w-[90%] max-w-[500px]">
        <h3 class="text-2xl mb-4">电脑义诊活动</h3>
        <p class="mb-4">
          欢迎来到橙果工作室的电脑义诊活动！我们提供免费的电脑故障诊断和基础维修服务。
        </p>
        <p class="mb-4">
          点击右上角的,<b>“橙果基建”</b>，在<b>下拉表单</b>点击<b>“电脑义诊预约”</b>，开启您的义诊之旅~
        </p>
        <div class="flex justify-center gap-4">
          <button @click="handleCloseDialog" class="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600">
            关闭
          </button>
        </div>
      </div>
    </div>
    <div v-if="da && da.content" v-html="da.content" class="content"></div>
    <div v-else><about /></div>
    <information />
    <data-orange />
    <div class="flex justify-center mt-20">
      <button
      class="bg-blue-500 p-4 rounded-full text-white flex items-center hover:shadow-xl hover:translate-y-0.5 transition">
      <span class="font-bold mr-1" @click="$router.push({ name: 'join'})">加入橙果工作室<i class="fa fa-arrow-right ml-2 inline-block" aria-hidden="true"></i></span>
    </button>
  </div>
  </div>
</template>

<style scoped>
/* 使用 :deep() 伪类选择器穿透作用域限制 */
.content :deep(p) {
  font-size: 25px;
  color: #272525cb;
  /* text-align: ; */
  margin: 0 15%;
  line-height: 2.0; /* 设置合适的行间距 */
  letter-spacing: 0.5px; /* 设置字间距 */
  font-weight: 600;
}

.content :deep(img) {
  max-width: 100%;
  height: auto;
  margin: auto;
}

/* 添加边框和内边距给 v-html 内容的容器 */
.content {
  border: 1px solid #eaeaea; /* 轻微的边框 */
  padding: 20px; /* 内边距 */
  background-color: #fff; /* 背景色 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.27); /* 轻微的阴影 */
  border-radius: 10px; /* 边框圆角 */
  margin: 20px 15%; /* 上下外边距 */
  overflow: hidden; /* 防止浮动元素溢出容器 */
}

.content :deep(h1), .content :deep(h2), .content :deep(h3), .content :deep(h4), .content :deep(h5), .content :deep(h6) {
  color: #3a3a38;
  font-size: large;
  text-align: left;
  line-height: 2.0; /* 设置合适的行间距 */
  letter-spacing: 0.5px; /* 设置字间距 */
  font-weight: 600;
  text-align: justify; /* 文本两端对齐 */
  margin: 0 15%;
}
</style>

