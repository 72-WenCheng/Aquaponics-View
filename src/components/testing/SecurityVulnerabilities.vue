<template>
    <div class="panel vulnerabilities">
        <h2 class="panel-title">安全漏洞</h2>
        <div class="content-wrapper">
            <div class="vulnerability-stats">
                <div v-for="(vuln, idx) in vulnerabilities" :key="vuln.level" class="stat-item">
                    <span class="count" :style="{ color: vuln.color }">{{ vuln.count }}</span>
                    <span class="level-label" :style="{ color: vuln.color }">{{ vuln.level }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const vulnerabilities = ref([
    { level: '严重', count: 0, finalCount: 2, color: '#c0392b' },
    { level: '高危', count: 0, finalCount: 8, color: '#e74c3c' },
    { level: '中危', count: 0, finalCount: 12, color: '#f39c12' },
    { level: '低危', count: 0, finalCount: 20, color: '#3498db' },
]);

const animateCount = (vuln, finalValue, duration = 1500) => {
    let start = 0;
    const increment = finalValue / (duration / 16);
    if (finalValue === 0) return;
    const interval = setInterval(() => {
        start += increment;
        if (start >= finalValue) {
            vuln.count = finalValue;
            clearInterval(interval);
        } else {
            vuln.count = Math.ceil(start);
        }
    }, 16);
};

onMounted(() => {
    vulnerabilities.value.forEach(vuln => {
        animateCount(vuln, vuln.finalCount);
    });
});
</script>

<style scoped>
.vulnerabilities {
    flex: 1;
    display: flex;
    flex-direction: column;
}
.content-wrapper {
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}
.vulnerability-stats {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    gap: 28px;
    margin-top: 20px;
}
.stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 48px;
}
.count {
    font-size: 2em;
    font-weight: bold;
    line-height: 1.1;
}
.level-label {
    font-size: 1em;
    margin-top: 6px;
    letter-spacing: 2px;
    font-weight: 500;
}
</style> 