<script setup lang="ts">
import top from '@/components/top.vue';
import introduction from '@/components/introduction.vue';
import { getWebsiteDate } from '@/api/content';
import { ref } from 'vue';

const slogan = `<h1>橙果工作室</h1>
                <h1>大数据组</h1>`

const paragraph = `
<p>大数据组欢迎对大数据感兴趣、想学习数据分析和数据抓取的同学加入我们！我们致力于收集、处理和分析大量数据，以获取有用的信息和洞察力。</p>
<p>数据探索与洞察力：从抓取到分析，揭示数据中的趋势、关联和模式。</p>
<p>大数据技术的发展为我们提供了许多有趣且具有挑战性的职业机会。</p>
<p>在大数据组中，我们将共同努力学习和探讨如何处理和分析大数据，为未来的持续发展奠定坚实的基础。</p>
<p>欢迎加入我们，一起探索大数据世界！</p>
`
let da = ref();
const getAllData = async ()=>{
  const data = (await getWebsiteDate(9)).data;
  da.value = data;
}
getAllData();

</script>

<template>
  <div>
    <top :slogan="slogan" />
    <div v-if="da && da.content" v-html="da.content" class="content"></div>
    <div v-else><introduction title="大数据组简介" :paragraph="paragraph" img-src="/group/bigdata.jpg" />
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

