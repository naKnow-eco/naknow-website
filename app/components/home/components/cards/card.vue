<template>
  <div class="card-wrapper">
    <div class="foreground card">
      <h2>{{ text }}</h2>
    </div>
    <div class="middleground card">
      <component :is="`svgo-home-cards-${name}`" alt="Card Image" />
    </div>
    <div class="background card" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  text: string;
  name: string;
}>();
</script>

<style scoped lang="postcss">
.card-wrapper {
  display: flex;
  position: relative;
  aspect-ratio: 16 / 9;
  width: 18rem;
  z-index: $z-base;

  .card {
    position: absolute;
    overflow: hidden;
    border-radius: $radius-lg;
    inset: 0;
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
    @add-mixin transition-bounce 0.6s, 1.1;

    &.background {
      background-color: $gray-light;
      z-index: -1;
    }

    h2 {
      font-size: 0.9375rem;
      color: $blue-dark;
    }

    &.middleground {
      background-color: $blue-dark;
      z-index: 0;

      svg {
        width: auto;
        height: 100%;
        color: $blue-light;
      }
    }

    &.foreground {
      background-color: $white-light;
      text-wrap: wrap;
      text-align: end;
      z-index: 1;
      padding: 1rem;
      @add-mixin shadow;
      text-transform: uppercase;
    }
  }

  .background { transform: none; }
  .middleground { transform: none; }
  .foreground { transform: translate(4rem, -3rem); }

  /* the last card mirrors leftward so the explode never leaves the viewport */
  &:last-child {
    .foreground { transform: translate(-4rem, -3rem); }
  }

  /* invisible hit area covering the exploded spread, so hovering the lifted
     white card also triggers the explode */
  &::after {
    content: '';
    position: absolute;
    inset: -5rem -6rem -3.5rem -2rem;
  }

  &:last-child::after {
    inset: -5rem -2rem -3.5rem -6rem;
  }

  @media (hover: hover) {
    &:hover {
      .background { transform: translate(-1.5rem, -1.5rem); }
      .middleground { transform: translate(3rem, 3rem); }
      .foreground { transform: translate(5.5rem, -4.5rem); }
    }

    &:last-child:hover {
      .background { transform: translate(1.5rem, -1.5rem); }
      .middleground { transform: translate(-3rem, 3rem); }
      .foreground { transform: translate(-5.5rem, -4.5rem); }
    }
  }
}
</style>
