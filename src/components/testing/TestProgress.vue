<template>
  <div class="progress-panel">
    <div class="progress-title">测试进度</div>
    <div class="svg-progress-bar">
      <svg :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`">
        <defs>
          <linearGradient :id="gradientId" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#00f7ff" />
            <stop offset="100%" stop-color="#0ff" />
          </linearGradient>
        </defs>
        <!-- 背景条 -->
        <rect :width="width" :height="height" rx="20" fill="#102840" />
        <!-- 第一层水波 -->
        <g>
          <path
            :d="wavePath1"
            :fill="waveGradient"
            :style="{ transform: `translateX(${waveOffset1}px)`, transition: 'transform 0.1s linear' }"
            opacity="0.95"
          />
        </g>
        <!-- 第二层水波（更浅色+透明） -->
        <g>
          <path
            :d="wavePath2"
            :fill="waveGradient"
            :style="{ transform: `translateX(${waveOffset2}px)`, transition: 'transform 0.1s linear' }"
            opacity="0.55"
          />
        </g>
        <!-- 蒙版裁剪波浪 -->
        <rect :width="width" :height="height" rx="20" fill="none" stroke="none" />
      </svg>
      <span class="progress-text">{{ percent }}%</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { watch } from 'vue';
import TestPlans from './TestPlans.vue';

// 假设通过props接收测试计划数据
const props = defineProps({
  testPlans: {
    type: Array,
    default: () => []
  }
});

const progress = computed(() => {
  if (!props.testPlans.length) return 0;
  const completed = props.testPlans.filter(item => item.status === 'completed').length;
  return Math.round((completed / props.testPlans.length) * 100);
});

const percent = ref(progress.value); // 进度百分比，强制100
const width = 650; // 进度条宽度调整为650
const height = 36;
const waveAmplitude1 = 9; // 第一层波峰高度
const waveAmplitude2 = 6; // 第二层波峰高度
const waveLength1 = 120; // 第一层波长
const waveLength2 = 80;  // 第二层波长
const waveSpeed1 = 1.2; // 第一层水流速度
const waveSpeed2 = 0.7; // 第二层水流速度

const waveOffset1 = ref(0);
const waveOffset2 = ref(0);
let animId = null;

// 生成渐变id，防止多组件冲突
const gradientId = `wave-gradient-${Math.random().toString(36).slice(2, 8)}`;
const waveGradient = `url(#${gradientId})`;

const waveY = computed(() => {
  // 进度百分比转为Y坐标（SVG坐标系y向下）
  return height - (percent.value / 100) * height;
});

const wavePath1 = computed(() => {
  let d = '';
  const points = [];
  for (let x = 0; x <= width + waveLength1; x += 2) {
    const y = waveY.value + waveAmplitude1 * Math.sin((x + waveOffset1.value) / waveLength1 * 2 * Math.PI);
    points.push(`${x},${y}`);
  }
  d += `M0,${height} L` + points.join(' ') + ` L${width},${height} Z`;
  return d;
});

const wavePath2 = computed(() => {
  let d = '';
  const points = [];
  for (let x = 0; x <= width + waveLength2; x += 2) {
    // 第二层波浪错位叠加
    const y = waveY.value + waveAmplitude2 * Math.sin((x + waveOffset2.value + 40) / waveLength2 * 2 * Math.PI);
    points.push(`${x},${y}`);
  }
  d += `M0,${height} L` + points.join(' ') + ` L${width},${height} Z`;
  return d;
});

function animateWave() {
  waveOffset1.value = (waveOffset1.value + waveSpeed1) % waveLength1;
  waveOffset2.value = (waveOffset2.value + waveSpeed2) % waveLength2;
  animId = requestAnimationFrame(animateWave);
}

onMounted(() => {
  animateWave();
});
onUnmounted(() => {
  cancelAnimationFrame(animId);
});
</script>

<style scoped>
.progress-panel {
  margin-top: 18px;
  background: rgba(10, 25, 47, 0.7);
  border-radius: 12px;
  padding: 18px 18px 22px 18px;
  box-shadow: 0 0 18px #00eaff44;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
}
.progress-title {
  color: #00f7ff;
  font-size: 1.15em;
  font-weight: bold;
  margin-bottom: 12px;
  letter-spacing: 2px;
}
.svg-progress-bar {
  width: 650px; /* 拉长进度条 */
  height: 36px;
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 0 12px #00eaff55 inset, 0 0 24px #00eaff22;
  background: #102840;
}
.progress-text {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  font-weight: bold;
  text-shadow: 0 0 12px #00f7ff, 0 2px 8px #000;
  font-size: 2em;
  z-index: 2;
  pointer-events: none;
  letter-spacing: 1px;
}
</style> 