<template>
  <div class="panel system-performance">
    <h2 class="panel-title">系统性能指标</h2>
    <div class="chart-container">
      <div ref="chartRef" style="width:100%;height:300px;"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import * as echarts from 'echarts';

const cpuData = ref([]);
const memData = ref([]);
const threadsData = ref([]);
const timeLabels = ref([]);
let chartInstance = null;
let timer = null;

const fetchPerformance = async () => {
  try {
    const res = await fetch('http://localhost:8081/api/performance');
    const data = await res.json();
    console.log('性能数据', data);
    const now = new Date();
    const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0') + ':' + now.getSeconds().toString().padStart(2, '0');
    timeLabels.value.push(time);
    cpuData.value.push(Number(data.cpu));
    memData.value.push(Number(data.mem));
    threadsData.value.push(Number(data.threads));
    if (timeLabels.value.length > 20) {
      timeLabels.value.shift();
      cpuData.value.shift();
      memData.value.shift();
      threadsData.value.shift();
    }
    renderChart();
  } catch (e) {}
};

const renderChart = () => {
  if (!chartInstance && chartRef.value) {
    chartInstance = echarts.init(chartRef.value);
  }
  if (chartInstance) {
    chartInstance.setOption({
      tooltip: { trigger: 'axis' },
      legend: {
        data: ['CPU', '内存', '线程'],
        textStyle: {
          color: '#00f7ff',      // 高亮蓝色
          fontWeight: 'bold',    // 加粗
          fontSize: 18           // 更大字号
        },
        itemWidth: 28,           // 图例标记宽度
        itemHeight: 14,          // 图例标记高度
        icon: 'circle',          // 圆形标记
        top: 10                  // 距离顶部距离
      },
      xAxis: { type: 'category', data: timeLabels.value },
      yAxis: { type: 'value' },
      series: [
        { name: 'CPU', type: 'line', data: cpuData.value, smooth: true },
        { name: '内存', type: 'line', data: memData.value, smooth: true },
        { name: '线程', type: 'line', data: threadsData.value, smooth: true }
      ]
    });
  }
};

const chartRef = ref(null);

onMounted(() => {
  fetchPerformance();
  timer = setInterval(fetchPerformance, 5000);
});
onUnmounted(() => {
  clearInterval(timer);
  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }
});
</script>

<style scoped>
.system-performance {
  min-height: 220px;
}
.chart-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.legend {
  display: flex;
  gap: 18px;
  margin-top: 10px;
  font-size: 0.95em;
}
.dot {
  display: inline-block;
  width: 14px;
  height: 6px;
  border-radius: 3px;
  margin-right: 6px;
}
.dot-throughput {
  background: #00eaff;
  box-shadow: 0 0 6px #00eaff;
}
.dot-response {
  background: #ffb300;
  box-shadow: 0 0 6px #ffb300;
}
.dot-concurrent {
  background: #1edbff;
  box-shadow: 0 0 6px #1edbff;
}
.legend-item {
  color: #fff;
  font-weight: bold;
  text-shadow: 0 0 8px #000, 0 2px 8px #00eaff;
  font-size: 1.08em;
}
</style> 