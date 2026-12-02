<template>
  <nuxt-link
    external
    :href="$t(`${translation}.link`)"
    class="external-link"
    target="_blank"
    rel="noopener noreferrer"
  >
    <span>{{$t(`${translation}.text`)}}</span>
    <svgo-icon-external filled />
  </nuxt-link>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  translation: string;
}>(), {

});
</script>

<style scoped lang="postcss">
.external-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: transform 160ms cubic-bezier(0.175, 0.9, 0.3, 1.1);

  &:active {
    transform: scale(0.97);
  }

  .nuxt-icon {
    width: 1rem;
    height: auto;
    margin-bottom: inherit;
  }
}
</style>
