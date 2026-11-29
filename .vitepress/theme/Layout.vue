<script setup>
import { onMounted, onUnmounted, watch } from 'vue';
import { useData, useRoute } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { syncPictureTheme } from './picture-theme.mjs';

const { isDark } = useData();
const route = useRoute();
let stop;
let systemTheme;
const sync = () => syncPictureTheme(document, isDark.value, systemTheme.matches);

onMounted(() => {
  systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  systemTheme.addEventListener('change', sync);
  stop = watch([isDark, () => route.path], sync, { immediate: true, flush: 'post' });
});
onUnmounted(() => {
  stop?.();
  systemTheme?.removeEventListener('change', sync);
});
</script>

<template>
  <DefaultTheme.Layout />
</template>
