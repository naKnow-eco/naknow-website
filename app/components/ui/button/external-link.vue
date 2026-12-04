<template>
  <nuxt-link
    external
    :href="resolvedHref"
    :class="['external-link', variant]"
    target="_blank"
    rel="noopener noreferrer"
  >
    <span>{{ resolvedText }}</span>
    <svgo-icon-external filled />
  </nuxt-link>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  /** i18n key exposing `.link` and `.text` */
  translation?: string;
  /** direct overrides (e.g. mailto links) */
  href?: string;
  text?: string;
  variant?: 'dark' | 'gold' | 'light';
}>(), {
  variant: 'dark',
});

const resolvedHref = computed(() => props.href ?? $t(`${props.translation}.link`));
const resolvedText = computed(() => props.text ?? $t(`${props.translation}.text`));
</script>

<style scoped lang="postcss">
.external-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: $radius-lg;
  @add-mixin shadow;

  @add-mixin transition-bounce 0.4s, 1.1;
  transition-property: all;

  .nuxt-icon {
    width: 1rem;
    height: auto;
    margin-bottom: inherit;
  }

  @media (hover: hover) {
    &:hover { scale: 1.05; }
  }

  &:focus { outline-color: $gold-light; scale: 1.05; }
  &:active {
    transform: scale(0.97);
    transition-duration: 160ms;
  }

  &.dark {
    background-color: $blue-dark;
    color: $white-light;

    &:hover {
      background-color: $blue-light;
      color: $blue-dark;
    }
  }

  &.gold {
    background-color: $gold-light;
    color: $blue-dark;
    font-size: 0.875rem;
    padding: 0.5rem 0.75rem;

    &:hover {
      background-color: $gold-dark;
      color: $white-light;
    }
  }

  &.light {
    background-color: $white-light;
    color: $blue-dark;
    text-decoration: underline;

    span {
      text-decoration: underline;
    }

    &:hover {
      background-color: $gold-light;
    }
  }
}
</style>