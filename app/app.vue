<template>
  <client-only>
    <nuxt-layout :name="layout" :key="layout">
      <nuxt-page />
    </nuxt-layout>
    <template #fallback>
      <nuxt-layout name="default" key="default">
        <nuxt-page />
      </nuxt-layout>
    </template>
  </client-only>
</template>

<script setup lang="ts">
const device = useDevice();

// Follow viewport width on the client so a narrow desktop window gets the
// mobile layout (burger header) instead of a squeezed desktop header.
// 1024px = the site's tablet breakpoint (styles/variables/media.ts).
const width = ref(1280);
let cleanup: (() => void) | undefined;

onMounted(() => {
  const update = () => {
    width.value = window.innerWidth;
  };
  update();
  window.addEventListener('resize', update);
  cleanup = () => window.removeEventListener('resize', update);
});

onBeforeUnmount(() => cleanup?.());

const layout = computed(() => (device.isMobileOrTablet || width.value <= 1024 ? 'mobile' : 'default'));

const {
  t, locale,
} = useI18n();

useSeoMeta({
  title: `naKnow | ${t('home.hero.title')}`,
  ogTitle: `naKnow | ${t('home.hero.title')}`,
  ogLocale: locale,
  description: t('home.hero.description'),
  ogDescription: t('home.hero.description'),
});

</script>
