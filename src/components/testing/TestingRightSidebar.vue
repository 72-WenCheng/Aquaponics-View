<template>
    <aside class="right-sidebar">
        <TestCases />
        <Bugs />
        <SystemPerformance />
        <SecurityVulnerabilities />
    </aside>
</template>

<script setup>
import TestCases from './TestCases.vue';
import Bugs from './Bugs.vue';
import SecurityVulnerabilities from './SecurityVulnerabilities.vue';
import SystemPerformance from './SystemPerformance.vue';
</script>

<style scoped>
.right-sidebar {
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
}
</style> 