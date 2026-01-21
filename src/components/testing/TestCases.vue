<template>
    <div class="panel test-cases">
        <h2 class="panel-title">测试用例</h2>
        <div class="content-wrapper">
            <div class="case-stats">
                <div class="stat-item">
                    <span class="value">{{ totalCases.toLocaleString() }}</span>
                    <span class="label">总用例数</span>
                </div>
                <div class="stat-item">
                    <span class="value">{{ automationRate }}%</span>
                    <span class="label">自动化率</span>
                </div>
            </div>
            <div class="execution-stats">
                <div class="progress-bar">
                    <div class="passed" :style="{ width: passedWidth + '%' }"></div>
                    <div class="failed" :style="{ width: failedWidth + '%' }"></div>
                    <div class="skipped" :style="{ width: skippedWidth + '%' }"></div>
                </div>
                <div class="legend">
                    <span><i class="dot passed-dot"></i>通过: 80%</span>
                    <span><i class="dot failed-dot"></i>无效: 10%</span>
                    <span><i class="dot skipped-dot"></i>有效: 90</span>
                    <span><i class="dot failed-dot"></i>失败: 20%</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const totalCases = ref(0);
const automationRate = ref(0);
const passedWidth = ref(0);
const failedWidth = ref(0);
const skippedWidth = ref(0);

const animateCount = (targetRef, finalValue, duration = 1500) => {
    let start = 0;
    const increment = finalValue / (duration / 16);
    const interval = setInterval(() => {
        start += increment;
        if (start >= finalValue) {
            targetRef.value = finalValue;
            clearInterval(interval);
        } else {
            targetRef.value = Math.ceil(start);
        }
    }, 16);
};

onMounted(() => {
    animateCount(totalCases, 1234);
    animateCount(automationRate, 39);
    setTimeout(() => {
        passedWidth.value = 75;
        failedWidth.value = 15;
        skippedWidth.value = 10;
    }, 100);
});
</script>

<style scoped>
.test-cases {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.content-wrapper {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.case-stats {
    display: flex;
    justify-content: space-around;
    margin: 20px 0;
}
.stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.stat-item .value {
    font-size: 2em;
    font-weight: bold;
    color: #00f7ff;
}
.stat-item .label {
    font-size: 0.9em;
    color: #ccc;
}
.execution-stats {
    margin-top: 20px;
}
.progress-bar {
    display: flex;
    height: 15px;
    border-radius: 8px;
    overflow: hidden;
}
.progress-bar .passed {
    background-color: #2ecc71;
}
.progress-bar .failed {
    background-color: #e74c3c;
}
.progress-bar .skipped {
    background-color: #f1c40f;
}
.legend {
    display: flex;
    justify-content: space-around;
    margin-top: 10px;
}
.legend span {
    display: flex;
    align-items: center;
    font-size: 1.08em;
    color: #fff;
    font-weight: bold;
    text-shadow: 0 0 8px #000, 0 2px 8px #00f7ff;
}
.dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-right: 5px;
}
.passed-dot {
    background-color: #2ecc71;
}
.failed-dot {
    background-color: #e74c3c;
}
.skipped-dot {
    background-color: #f1c40f;
}
.progress-bar .passed,
.progress-bar .failed,
.progress-bar .skipped {
    transition: width 1.5s ease-in-out;
}
.value {
    transition: all 0.3s ease-in-out;
}
</style> 