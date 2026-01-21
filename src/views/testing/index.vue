<template>
    <div class="dashboard-container testing-page">
        <DashboardHeader />
        <main class="dashboard-content">
            <TestingLeftSidebar />
            <TestingCenterContent />
            <TestingRightSidebar />
        </main>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useComponentStore } from '@/stores/component';
import DashboardHeader from '@/components/DashboardHeader.vue';
import TestingLeftSidebar from '@/components/testing/TestingLeftSidebar.vue';
import TestingCenterContent from '@/components/testing/TestingCenterContent.vue';
import TestingRightSidebar from '@/components/testing/TestingRightSidebar.vue';

const componentStore = useComponentStore();
onMounted(() => {
  componentStore.currentTab = 3;
});
</script> 