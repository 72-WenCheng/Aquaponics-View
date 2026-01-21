<template>
    <div class="panel test-reports">
        <h2 class="panel-title">测试报告</h2>
        <ul class="report-list">
            <li v-for="report in reports" :key="report.id">
                <span class="report-name">{{ report.name }}</span>
                <button @click="viewReport(report)">查看</button>
            </li>
        </ul>
        <div v-if="showDialog" class="modal-mask">
            <div class="modal-dialog">
                <div class="modal-header">
                    <span>{{ currentReport.name }}</span>
                    <button class="close-btn" @click="showDialog = false">×</button>
                </div>
                <div class="modal-content">
                    <p v-if="currentReport.detail">{{ currentReport.detail }}</p>
                    <p v-else>暂无详细内容</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const reports = ref([
    { id: 1, name: 'V2.3 功能测试报告', detail: 'V2.3版本主要功能点全部通过，发现2个低优先级UI问题。' },
    { id: 2, name: 'V2.4 回归测试报告', detail: '回归测试通过，修复了上个版本遗留的3个Bug。' },
    { id: 3, name: '性能压测初步报告', detail: '系统最大吞吐量达到1200TPS，响应时间P95为180ms。' },
    { id: 4, name: 'Q2 安全审计报告', detail: '未发现高危漏洞，存在1个中危和2个低危安全隐患。' },
]);

const showDialog = ref(false);
const currentReport = ref({});

function viewReport(report) {
    currentReport.value = report;
    showDialog.value = true;
}
</script>

<style scoped>
.test-reports {
    flex: 1;
}
.report-list {
    list-style: none;
    padding: 0;
    margin: 0;
    overflow-y: auto;
}
.report-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.report-name {
    color: #fff;
}
button {
    background-color: #3498db;
    color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s;
}
button:hover {
    background-color: #2980b9;
}
.modal-mask {
    position: fixed;
    z-index: 9999;
    left: 0; top: 0; right: 0; bottom: 0;
    background: rgba(10, 25, 47, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
}
.modal-dialog {
    background: #102840;
    border: 1.5px solid #3fa7ff;
    border-radius: 10px;
    min-width: 320px;
    max-width: 90vw;
    box-shadow: 0 0 24px #00eaff44;
    animation: modalIn 0.25s;
}
@keyframes modalIn {
    from { transform: scale(0.8); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}
.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 1.2em;
    font-weight: bold;
    color: #3fa7ff;
    border-bottom: 1px solid #1edbff44;
    padding: 12px 18px 8px 18px;
}
.close-btn {
    background: none;
    border: none;
    color: #3fa7ff;
    font-size: 1.5em;
    cursor: pointer;
    line-height: 1;
    padding: 0 2px;
}
.modal-content {
    padding: 18px 22px 22px 22px;
    color: #fff;
    font-size: 1.05em;
    min-height: 60px;
}
</style> 