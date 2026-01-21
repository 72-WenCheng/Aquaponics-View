<template>
    <div class="panel test-plans">
        <h2 class="panel-title">测试计划</h2>
        <ul class="plan-list">
            <li v-for="plan in testPlans" :key="plan.name">
                <a :href="plan.link" class="plan-link" target="_blank">
                    <span class="plan-name">{{ plan.name }}</span>
                </a>
                <span :class="['plan-status', plan.status]">{{ getStatusText(plan.status) }}</span>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref } from 'vue';

// 假链接和状态（后续可替换为真实数据）
const testPlans = ref([
    { name: '项目背景', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=ebi696', status: 'completed' },
    { name: '项目目标', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=vlvc6w', status: 'completed' },
    { name: '测试策略', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=BB08J2', status: 'completed' },
    { name: '测试范围', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=v05tly', status: 'completed' },
    { name: '进度计划', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=lm7m3b', status: 'completed' },
    { name: '测试环境', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=u7emv3', status: 'completed' },
    { name: '工具环境', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=ky4aqj', status: 'completed' },
    { name: '团队分工', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=rvv9uh', status: 'completed' },
    { name: '风险管理', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=ew0yjm', status: 'completed' },
    { name: '交付', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=510bqs', status: 'completed' },
    { name: '附件', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=d1rqzq', status: 'completed' },
    { name: '测试流程', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=6xbfq1', status: 'completed' },
    { name: '每日汇报', link: 'https://docs.qq.com/sheet/DWnZKQXJWS1RpQVFE?nlc=1&tab=q9vaor', status: 'completed' },
]);

const getStatusText = (status) => {
    switch (status) {
        case 'completed':
            return '已完成';
        case 'in-progress':
            return '进行中';
        case 'pending':
            return '未开始';
        default:
            return '未知';
    }
};
</script>

<style scoped>
.test-plans {
    flex: 1;
}
.plan-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 12px 16px;
}
.plan-list li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: calc(50% - 8px);
    min-width: 220px;
    background: rgba(10, 25, 47, 0.7);
    border-radius: 8px;
    padding: 12px 16px;
    box-sizing: border-box;
    transition: background 0.2s, box-shadow 0.2s, transform 0.2s;
    cursor: pointer;
    border-bottom: none;
}
.plan-list li:hover {
    background: rgba(0, 247, 255, 0.12);
    box-shadow: 0 2px 12px #00eaff44;
    transform: translateY(-2px) scale(1.02);
}
.plan-link {
    color: #fff;
    text-decoration: none;
    font-size: 1.08em;
    font-weight: 500;
    flex: 1;
    transition: color 0.2s;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.plan-list li:hover .plan-link {
    color: #00f7ff;
    text-shadow: 0 0 8px #00f7ff;
}
.plan-status {
    margin-left: 18px;
    padding: 4px 14px;
    border-radius: 12px;
    font-size: 0.98em;
    font-weight: bold;
    letter-spacing: 1px;
    box-shadow: 0 0 6px #00eaff33;
    transition: background 0.2s, color 0.2s;
    white-space: nowrap;
}
.plan-status.completed {
    background-color: #00b894;
    color: #fff;
}
.plan-status.in-progress {
    background-color: #0984e3;
    color: #fff;
}
.plan-status.pending {
    background-color: #fdcb6e;
    color: #333;
}
@media (max-width: 600px) {
    .plan-list li {
        width: 100%;
    }
}
</style> 