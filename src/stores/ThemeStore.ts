import { defineStore } from 'pinia';
import { ref } from 'vue';

const THEME_STORAGE_KEY = 'buyer-portal-theme';

export const useThemeStore = defineStore('theme', () => {
  const isDark = ref(true);

  function applyTheme(dark: boolean) {
    isDark.value = dark;
    document.documentElement.classList.toggle('light', !dark);
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions in private mode
    }
  }

  function toggleTheme() {
    applyTheme(!isDark.value);
  }

  function initTheme() {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      saved = null;
    }

    if (saved === 'light') {
      applyTheme(false);
    } else {
      applyTheme(true);
    }
  }

  return {
    isDark,
    toggleTheme,
    initTheme,
  };
});
