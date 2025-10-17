<script setup lang="ts">
import top from '@/components/top.vue';
import introduction from '@/components/introduction.vue';
import { getWebsiteDate } from '@/api/content';
import { ref } from 'vue';

const slogan = `<h1>橙果工作室</h1>
                <h1>事务部</h1>`

const paragraph = `
<p>事务部是一个非常重要的部门，其职责涵盖了各个方面，包括活动记录、人事管理和财务管理等。这些职责使得事务部成为了组织中的核心力量，对于保证组织的顺利运转和决策的准确性起到了至关重要的作用。</p>
<p>同时，事务部还要负责沟通和协调各个部门，确保信息的及时传递和工作的顺利协调。这样的职责使得事务部成为了工作室的参谋和副手，为组织的决策和发展提供了重要的支持和帮助。</p>
`
let da = ref();
const getAllData = async () => {
  const data = (await getWebsiteDate(3)).data;
  da.value = data;
}
getAllData();
</script>
<template>
  <div>
    <top :slogan="slogan" />
    <div v-if="da && da.content" v-html="da.content" class="content"></div>
    <div v-else>
      <introduction title="事务部简介" :paragraph="paragraph" img-src="/department/affairsDepartment.jpg" />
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
