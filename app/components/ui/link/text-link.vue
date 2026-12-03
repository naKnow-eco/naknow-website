<template>
  <component :is="tag" :class="['text-link', variant]">
    <slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  /** rendered element: 'a' (attrs fall through: href, download…) or 'button' */
  tag?: 'a' | 'button';
  /** visual tone — current: tuned for dark surfaces */
  variant?: 'gold';
}>(), {
  tag: 'a',
  variant: 'gold',
});
</script>

<style scoped lang="postcss">
.text-link {
  color: $gold-dark;
  font-weight: 600;
  text-decoration: underline;
  transition: transform 160ms cubic-bezier(0.175, 0.9, 0.3, 1.1), color 0.2s ease;

  &:hover {
    color: $white-light;
  }

  &:active {
    transform: scale(0.97);
  }
}
</style>