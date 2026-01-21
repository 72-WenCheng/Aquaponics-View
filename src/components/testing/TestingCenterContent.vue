<template>
    <main class="center-content">
        <!-- GBT25000标准横幅（无标签） -->
        <div class="gbt-banner">
            <span class="gbt-title">测试标准 国标GB/T 25000</span>
        </div>

        <!-- 用例复用统计图表 -->
        <div class="case-reuse-panel">
            <div ref="chartRef" class="case-chart"></div>
        </div>

        <!-- 保留原有内容 -->
        <TestBuildIntegration />
    </main>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import * as echarts from 'echarts';
import 'element-plus/es/components/dialog/style/css';
import TestBuildIntegration from './TestBuildIntegration.vue';

// 假数据
const caseStats = {
    total: 200,
    reports: [
        { type: '功能', count: 180, details: [{ id: 1, name: '登录功能用例' }, { id: 2, name: '注册功能用例' }] },
        { type: '安全', count: 50, details: [{ id: 3, name: 'SQL注入用例' }] },
        { type: '性能', count: 30, details: [{ id: 4, name: '高并发用例' }] },
        { type: '自动化', count: 120, details: [{ id: 5, name: '自动化脚本用例' }] },
        { type: '接口', count: 60, details: [{ id: 6, name: 'API用例' }] },
        { type: '单元', count: 90, details: [{ id: 7, name: '单元测试用例' }] },
        { type: '区块链', count: 20, details: [{ id: 8, name: '区块链用例' }] },
        { type: '物联网', count: 15, details: [{ id: 9, name: '物联网用例' }] },
    ]
};

const chartRef = ref(null);
let chartInstance = null;

onMounted(() => {
    nextTick(() => {
        chartInstance = echarts.init(chartRef.value);
        const option = {
            tooltip: {
                trigger: 'item',
                backgroundColor: 'rgba(10,25,47,0.95)',
                borderColor: '#00f7ff',
                textStyle: { color: '#fff', fontWeight: 'bold' },
                formatter: '{b}<br/>数量: {c} ({d}%)'
            },
            legend: {
                bottom: 0,
                data: caseStats.reports.map(r => r.type),
                textStyle: {
                    color: '#fff',
                    fontWeight: 'bold',
                    textShadowColor: '#0ff',
                    textShadowBlur: 6
                },
                itemWidth: 22,
                itemHeight: 14,
                backgroundColor: 'rgba(10,25,47,0.7)',
                borderRadius: 8,
                padding: [6, 16]
            },
            series: [
                {
                    name: '用例复用统计',
                    type: 'pie',
                    radius: ['48%', '78%'],
                    avoidLabelOverlap: true,
                    itemStyle: {
                        borderRadius: 12,
                        borderColor: '#222',
                        borderWidth: 3,
                        shadowBlur: 18,
                        shadowColor: 'rgba(0,247,255,0.25)'
                    },
                    label: {
                        show: true,
                        position: 'outside',
                        color: '#00f7ff',
                        fontWeight: 'bold',
                        fontSize: 22,
                        fontFamily: 'Microsoft YaHei',
                        textBorderColor: '#0a1a2f',
                        textBorderWidth: 4,
                        shadowColor: '#0ff',
                        shadowBlur: 10,
                        formatter: '{b}',
                        margin: 12
                    },
                    labelLine: {
                        show: true,
                        length: 32,
                        length2: 24,
                        lineStyle: { color: '#00f7ff', width: 2 }
                    },
                    labelLayout: {
                        hideOverlap: true
                    },
                    data: caseStats.reports.map(r => ({ value: r.count, name: r.type }))
                }
            ],
            animation: true,
            animationDuration: 1200
        };
        chartInstance.setOption(option);
        window.addEventListener('resize', () => chartInstance.resize());
    });
});
</script>

<style scoped>
.center-content {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    background: linear-gradient(180deg, #0a1a2f 60%, #0e223a 100%);
}
.gbt-banner {
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(90deg, #0a1a2f 0%, #0e223a 100%);
    border-radius: 32px;
    margin: 28px 0 18px 0;
    padding: 24px 48px 24px 48px;
    box-shadow: 0 0 32px #00eaff88, 0 0 0 8px #0a1a2f inset, 0 8px 32px #00eaff33;
    border: 2px solid #00f7ff44;
    animation: bannerIn 1s;
    backdrop-filter: blur(2px);
}
@keyframes bannerIn {
    from { opacity: 0; transform: translateY(-30px); }
    to { opacity: 1; transform: translateY(0); }
}
.gbt-title {
    font-size: 2em;
    font-weight: bold;
    color: #fff;
    letter-spacing: 2px;
    text-shadow: 0 0 12px #00f7ff, 0 2px 8px #000;
}
.case-reuse-panel {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 28px 0 18px 0;
}
.case-chart {
    width: 680px;
    height: 480px;
    background: rgba(10, 25, 47, 0.92);
    border-radius: 24px;
    box-shadow: 0 0 48px #00eaff77, 0 0 0 8px #0a1a2f inset;
    transition: box-shadow 0.3s;
    padding: 8px;
}
.case-dialog >>> .el-dialog__header {
    background: linear-gradient(90deg, #0ff 0%, #00f7ff 100%);
    color: #0a1a2f;
    font-weight: bold;
    font-size: 1.3em;
    border-radius: 18px 18px 0 0;
    text-align: center;
    letter-spacing: 1px;
    box-shadow: 0 2px 12px #00eaff44;
}
.case-dialog >>> .el-dialog__body {
    background: rgba(10, 25, 47, 0.92);
    color: #fff;
    font-size: 1.15em;
    border-radius: 0 0 18px 18px;
    text-align: center;
    font-family: 'Microsoft YaHei', 'Segoe UI', Arial, sans-serif;
    box-shadow: 0 4px 24px #00eaff33;
    padding: 28px 18px 32px 18px;
}
.case-dialog >>> .el-dialog {
    border-radius: 18px;
    box-shadow: 0 8px 48px #00eaff77, 0 0 0 8px #0a1a2f inset;
    background: rgba(10, 25, 47, 0.92);
    border: none;
}
.case-dialog >>> .el-dialog__headerbtn .el-dialog__close {
    color: #0a1a2f;
    font-size: 1.5em;
}
.case-dialog >>> ul {
    padding: 0;
    margin: 0;
    list-style: none;
}
.case-dialog >>> li {
    margin: 10px 0;
    font-size: 1.1em;
    letter-spacing: 1px;
    font-family: 'Microsoft YaHei', 'Segoe UI', Arial, sans-serif;
}
</style> 