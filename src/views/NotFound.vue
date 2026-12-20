<template>
  <div class="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
    <span
      class="inline-flex items-center rounded-full border border-(--border-subtle) bg-(--bg-surface) px-3 py-1 text-xs font-semibold text-(--text-muted)"
    >
      Ошибка 404
    </span>
    <h1 class="mt-4 text-2xl font-bold text-(--text-primary) sm:text-3xl">
      Страница не найдена
    </h1>
    <p class="mt-2 text-sm text-(--text-secondary)">
      Запрошенный адрес не существует. Вернитесь на страницу заявки №853933.
    </p>
    <router-link
      to="/"
      class="mt-6 inline-flex items-center rounded-xl bg-(--accent-primary) px-5 py-2.5 text-sm font-semibold text-white hover:bg-(--accent-primary-hover)"
    >
      Перейти к заявке №853933
    </router-link>
  </div>
</template>

<script setup lang="ts">
</script>
