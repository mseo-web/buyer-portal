<template>
  <div class="min-h-screen flex flex-col bg-(--bg-page) text-(--text-primary)">
    <Header />
    <main class="flex-1">
      <router-view />
    </main>
    <Footer />
    <ScrollToTop />
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import ScrollToTop from './components/ScrollToTop.vue';
import { useThemeStore } from './stores/ThemeStore';
import { useOrderStore } from './stores/OrderStore';

const router = useRouter();
const themeStore = useThemeStore();
const orderStore = useOrderStore();

onMounted(() => {
  window.scrollTo(0, 0);
  themeStore.initTheme();
  orderStore.initFromEnvironment();
});

watch(
  () => router.currentRoute.value.fullPath,
  () => {
    window.scrollTo(0, 0);
  }
);
</script>
