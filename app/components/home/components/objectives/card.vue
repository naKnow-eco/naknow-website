<template>
  <div class="objective">
    <div class="image">
      <component :is="`svgo-home-objectives-${name}`" alt="Card Image" />
    </div>
    <h3 class="text">{{ text }}</h3>
    <svgo-ui-hatches filled class="hatches" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  text: string;
  name: string;
}>();
</script>

<style scoped lang="postcss">
.objective {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;

  @add-mixin media mobile-tablet {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 1rem;
    align-items: center;

    .text {
      padding-left: 0;
    }

    .hatches {
      grid-column: 1 / -1;
      margin-top: 0.5rem;
    }
  }

  .text {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.45;
    color: $blue-dark;
    padding-left: 1.25rem;
  }

  .hatches {
    width: 100%;
    height: auto;
    margin-top: auto;
    color: $blue-light;
  }

  .image {
    position: relative;
    width: 3.5rem;
    height: 3.5rem;

    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1;
    svg {
      color: $white-light;
      width: 100%;
      height: 100%;
    }

    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: $blue-dark;
      border-radius: $radius-lg;
      z-index: -1;
    }

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: $blue-light;
      border-radius: $radius-lg;
      transform: translate(-0.4rem, -0.4rem);
      z-index: -1;
    }
  }
}
</style>