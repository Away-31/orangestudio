<script setup lang="ts">
import top from '@/components/top.vue';
import introduction from '@/components/introduction.vue';
import { getWebsiteDate } from '@/api/content';
import { ref } from 'vue';

const slogan = `<h1>橙果工作室</h1>
                <h1>全栈组</h1>`

const paragraph = `
<p>全栈组是一个氛围轻松的小组。在这里,你可以学习到各种基础的编程知识,无论是简单的静态页面,还是复杂小游戏等,学长们会一步步带你上手。</p>
<p>另外我们会关注科技与编码生态的最新动态,尽量做到步伐紧跟市场,眼光长于市场。</p>
<p>如果你想更进一步的学习,在这里成员们不仅能够提升技术水平，还能通过组织的各种活动分享知识、结交志同道合的朋友。无论你是初学者还是有一定基础，我们都欢迎你的加入，共同探索代码的世界</p>
`
let da = ref();
const getAllData = async () => {
  const data = (await getWebsiteDate(7)).data;
  da.value = data;
}
getAllData();

</script>

<template>
  <div>
    <top :slogan="slogan" />
    <div v-if="da && da.content" v-html="da.content" class="content"></div>
    <div v-else>
      <introduction title="全栈组简介" :paragraph="paragraph" img-src="/group/hardware.jpg" />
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
  line-height: 2.0;
  /* 设置合适的行间距 */
  letter-spacing: 0.5px;
  /* 设置字间距 */
  font-weight: 600;
}

.content :deep(img) {
  max-width: 100%;
  height: auto;
  margin: auto;
}

/* 添加边框和内边距给 v-html 内容的容器 */
.content {
  border: 1px solid #eaeaea;
  /* 轻微的边框 */
  padding: 20px;
  /* 内边距 */
  background-color: #fff;
  /* 背景色 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.27);
  /* 轻微的阴影 */
  border-radius: 10px;
  /* 边框圆角 */
  margin: 20px 15%;
  /* 上下外边距 */
  overflow: hidden;
  /* 防止浮动元素溢出容器 */
}

.content :deep(h1),
.content :deep(h2),
.content :deep(h3),
.content :deep(h4),
.content :deep(h5),
.content :deep(h6) {
  color: #3a3a38;
  font-size: large;
  text-align: left;
  line-height: 2.0;
  /* 设置合适的行间距 */
  letter-spacing: 0.5px;
  /* 设置字间距 */
  font-weight: 600;
  text-align: justify;
  /* 文本两端对齐 */
  margin: 0 15%;
}
</style>
