<template>
    <aside class="left-sidebar">
        <div v-if="loading" style="text-align:center;padding:40px 0;color:#39c5bb;font-size:20px;">加载中...</div>
        <template v-else>
            <MapPanel :contributionData="contributionData" />
            <TestPlans :testPlans="testPlans" />
            <TestProgress :testPlans="testPlans" />
        </template>
    </aside>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import MapPanel from './MapPanel.vue';
import TestPlans from './TestPlans.vue';
import TestProgress from './TestProgress.vue';

const contributionData = ref([]);
const loading = ref(true);
let timer = null;
const fetchData = async () => {
  loading.value = true;
  try {
    const res = await fetch('http://localhost:3000/api/contribution');
    const json = await res.json();
    contributionData.value = json.data;
  } catch (e) {
    contributionData.value = [];
  }
  loading.value = false;
};

// 建立测试计划数据源
const testPlans = ref([
  { name: '项目背景', status: 'completed' },
  { name: '项目目标', status: 'completed' },
  { name: '测试策略', status: 'completed' },
  { name: '测试范围', status: 'completed' },
  { name: '进度计划', status: 'completed' },
  { name: '测试环境', status: 'completed' },
  { name: '工具环境', status: 'completed' },
  { name: '团队分工', status: 'completed' },
  { name: '风险管理', status: 'completed' },
  { name: '交付', status: 'completed' },
  { name: '附件', status: 'completed' },
  { name: '测试流程', status: 'completed' },
  { name: '每日汇报', status: 'completed' }
]);

onMounted(() => {
  fetchData();
  timer = setInterval(fetchData, 10000);
});
onUnmounted(() => {
  clearInterval(timer);
});
</script>

<style scoped>
.left-sidebar {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
}
</style> 