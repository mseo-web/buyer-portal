<template>
  <div class="fixed bottom-6 right-6 z-50">
    <button
      v-if="isVisible"
      type="button"
      @click="scrollToTop"
      aria-label="Вернуться к началу страницы"
      class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-(--border-subtle) bg-(--accent-primary) text-white shadow-lg hover:bg-(--accent-primary-hover) active:scale-95"
    >
      <svg
        class="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const isVisible = ref(false);

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
};

const toggleVisibility = () => {
  isVisible.value = window.scrollY > 300;
};

onMounted(() => {
  window.addEventListener('scroll', toggleVisibility, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', toggleVisibility);
});
</script>
