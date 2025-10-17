<script setup lang="ts">
import top from '@/components/top.vue';
import introduction from '@/components/introduction.vue';
import { getWebsiteDate } from '@/api/content';
import { ref } from 'vue';

const slogan = `<h1>橙果工作室</h1>
                <h1>外宣部</h1>`

const paragraph = `
<p>外宣部是橙果学生组织中负责外部宣传和沟通的重要部门。分为外联和宣传两个板块，宣传方向主要职责包括宣传策划、媒体传播、社交媒体管理、宣传物料制作、摄影摄像；外联方向是主要致力于与校外企业和公司建立合作关系，争取赞助支持，同时加强与其他学校的合作与联络。</p>
<p>加入外宣部将为您提供丰富多样的学习和锻炼机会，包括参与宣传活动的策划和执行、学习宣传策略和技巧、积累宝贵的宣传和传媒经验。无论您对宣传、设计、摄影、媒体传播还是社交媒体运营以及与相关团体灵活沟通感兴趣，我们都欢迎您的加入，共同为橙果的发展做出贡献。</p>
`

let da = ref();
const getAllData = async () => {
  const data = (await getWebsiteDate(4)).data;
  da.value = data;
}
getAllData();

</script>

<template>
  <div>
    <top :slogan="slogan" />
    <div v-if="da && da.content" v-html="da.content" class="content"></div>
    <div v-else>
      <introduction title="外宣部简介" :paragraph="paragraph" img-src="/department/externalPropagandaDepartment.jpg" />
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
