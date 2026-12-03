<template>
  <nuxt-layout>
    <nuxt-page />
  </nuxt-layout>
</template>

<script setup lang="ts">
const {
  t, locale,
} = useI18n();

// Expose the active locale on <html> (accessibility + SEO).
useHead(() => ({ htmlAttrs: { lang: locale.value } }));

useSeoMeta({
  title: `naKnow | ${t('home.hero.title')}`,
  ogTitle: `naKnow | ${t('home.hero.title')}`,
  ogLocale: locale,
  description: t('home.hero.description'),
  ogDescription: t('home.hero.description'),
});

</script>
