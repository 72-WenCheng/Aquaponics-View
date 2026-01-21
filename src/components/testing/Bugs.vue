<template>
    <div class="panel bugs">
        <h2 class="panel-title">Bug 统计</h2>
        <div class="chart-wrapper">
            <div class="bug-chart">
                <div class="bar-item" v-for="bug in bugStats" :key="bug.priority">
                    <span class="priority">{{ bug.priority }}</span>
                    <div class="bar">
                        <div class="bar-inner" :style="{ width: bug.percentage + '%', backgroundColor: bug.color }"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const bugStats = ref([
    { priority: '最高', count: 0, finalCount: 5, percentage: 0, finalPercentage: 10, color: '#e74c3c' },
    { priority: '较高', count: 0, finalCount: 15, percentage: 0, finalPercentage: 30, color: '#e67e22' },
    { priority: '中等', count: 0, finalCount: 25, percentage: 0, finalPercentage: 50, color: '#f1c40f' },
    { priority: '较低', count: 0, finalCount: 5, percentage: 0, finalPercentage: 10, color: '#3498db' },
]);

const animateCount = (bug, finalValue, duration = 1500) => {
    let start = 0;
    const increment = finalValue / (duration / 16);
    if (finalValue === 0) return;
    const interval = setInterval(() => {
        start += increment;
        if (start >= finalValue) {
            bug.count = finalValue;
            clearInterval(interval);
        } else {
            bug.count = Math.ceil(start);
        }
    }, 16);
};

onMounted(() => {
    setTimeout(() => {
        bugStats.value.forEach(bug => {
            animateCount(bug, bug.finalCount);
            bug.percentage = bug.finalPercentage;
        });
    }, 100);
});
</script>

<style scoped>
.bugs {
    flex: 1;
    display: flex;
    flex-direction: column;
}
.chart-wrapper {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.bug-chart {
    margin-top: 15px;
}
.bar-item {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}
.priority {
    width: 50px;
    font-size: 0.9em;
    color: #fff;
    font-weight: bold;
    text-shadow: 0 0 8px #000, 0 2px 8px #00eaff;
}
.bar {
    flex-grow: 1;
    height: 12px;
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 6px;
    margin: 0 10px;
}
.bar-inner {
    height: 100%;
    border-radius: 6px;
    transition: width 1.5s ease-in-out;
}
</style> 