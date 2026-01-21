<template>
    <div class="panel build-integration">
        <h2 class="panel-title">测试构建集成</h2>
        <ul class="build-list">
            <li v-for="build in builds" :key="build.id" class="build-item">
                <div class="build-info">
                    <div class="build-main">
                        <span class="build-name">{{ build.name }}</span>
                        <span class="build-author"> by {{ build.author }}</span>
                    </div>
                    <div class="build-meta">
                        <span class="build-commit">#{{ build.commit }}</span> -
                        <span class="build-time">{{ build.time }}</span>
                    </div>
                </div>
                <div :class="['build-status', build.status]">
                    <i :class="['icon', getStatusIcon(build.status)]"></i>
                    <span>{{ getStatusText(build.status) }}</span>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const builds = ref([
    { id: 1, name: '主分支 #251', time: '5分钟前', status: 'success', author: 'Ric', commit: 'a1b2c3d' },
    { id: 2, name: '功能-精准种植 #18', time: '2小时前', status: 'success', author: 'pwc', commit: 'f4e5d6c' },
    { id: 3, name: '功能-预警 #32', time: '昨天', status: 'failure', author: 'pws', commit: 'b7c8d9e' },
    { id: 4, name: '测试分支 #882', time: '昨天', status: 'success', author: 'nwj', commit: 'h1i2j3k' },
    { id: 5, name: '构建集成 #250', time: '2天前', status: 'success', author: 'sdh', commit: 'l4m5n6o' }
]);

const getStatusText = (status) => {
    return status === 'success' ? '构建成功' : '构建失败';
};

const getStatusIcon = (status) => {
    return status === 'success' ? '✓' : '✗';
};
</script>

<style scoped>
.build-integration {
    flex: 1;
    display: flex;
    flex-direction: column;
}
.build-list {
    list-style: none;
    padding: 0;
    margin: 0;
    flex-grow: 1;
    overflow-y: auto;
}
.build-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 10px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.build-info {
    display: flex;
    flex-direction: column;
    gap: 5px;
}
.build-main {
    display: flex;
    align-items: baseline;
}
.build-name {
    font-weight: bold;
    color: #fff;
}
.build-author {
    font-size: 0.8em;
    color: #bbb;
    margin-left: 8px;
}
.build-meta {
    font-size: 0.8em;
    color: #888;
}
.build-commit {
    font-family: monospace;
}
.build-status {
    display: flex;
    align-items: center;
    gap: 8px;
}
.build-status .icon {
    font-size: 1.5em;
}
.build-status.success {
    color: #27ae60;
}
.build-status.failure {
    color: #c0392b;
}
</style> 