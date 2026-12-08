<template>
  <nuxt-link
    class="member"
    :href="value.url"
    target="_blank"
    rel="noopener noreferrer"
  >
    <nuxt-img :src="value.logo" :width="value.logoWidth" :height="value.logoHeight" :alt="value.name" loading="lazy" />
  </nuxt-link>
</template>

<script setup lang="ts">
import type { Member } from '@/domains/members';

withDefaults(defineProps<{
  value: Member;
}>(), {

});
</script>

<style scoped lang="postcss">
.member {
  display: flex;
  align-items: center;

  img {
    width: auto;
    height: 3rem;
    object-fit: contain;
  }
}
</style>
