<script setup lang="ts">
import top from '@/components/top.vue';
import introduction from '@/components/introduction.vue';
import { getWebsiteDate } from '@/api/content';
import { ref } from 'vue';

const slogan = `<h1>橙果工作室</h1>
                <h1>学习部</h1>`

const paragraph = `
<p>学习部是橙果工作室负责学习相关事务的核心部门。在这个部门中，我们管理丰富多样的学习资源，同时也策划并推动各类学习活动。我们的使命还包括监督工作室成员的学习进展，确保他们能够高效地管理自己的学习。</p>
<p>在学习部，我们致力于营造一个积极的学习氛围，激发成员的学习热情。通过不断创新和改进，我们努力推动工作室成员在各自领域的不断成长和进步。</p>
`
let da = ref();
const getAllData = async () => {
  const data = (await getWebsiteDate(2)).data;
  da.value = data;
}
getAllData();


</script>

<template>
  <div>
    <top :slogan="slogan" />
    <div v-if="da && da.content" v-html="da.content" class="content"></div>
    <div v-else>
      <introduction title="学习部简介" :paragraph="paragraph" img-src="/department/xxb.jpg" />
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
