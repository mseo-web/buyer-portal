<template>
  <div class="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
    <DemoControlsBar />
    <OrderStatusPipeline />
    <OrderSummaryCards />
    <PayerDetailsCard />
    <OrderItemsList />
    <OrderActivityLog />
  </div>
</template>

<script setup lang="ts">
import DemoControlsBar from '../components/DemoControlsBar.vue';
import OrderStatusPipeline from '../components/OrderStatusPipeline.vue';
import OrderSummaryCards from '../components/OrderSummaryCards.vue';
import PayerDetailsCard from '../components/PayerDetailsCard.vue';
import OrderItemsList from '../components/OrderItemsList.vue';
import OrderActivityLog from '../components/OrderActivityLog.vue';
</script>
