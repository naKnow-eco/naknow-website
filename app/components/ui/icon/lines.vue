<template>
  <div class="home-lines">
    <img
      :src="`/img/lines-${color}.svg`"
      class="background-lines"
      width="2763"
      height="3317"
      alt=""
      aria-hidden="true"
      loading="lazy"
      :style="{ scale }"
    />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  color?: 'gold' | 'blue';
  scale?: number;
}>(), {
  color: 'gold',
  scale: 1,
});
</script>

<style scoped lang="postcss">
.home-lines {
  overflow: hidden;

  img {
    display: block;
    height: 3317px;
    width: 2763px;
    transform-origin: top left;
  }
}
</style>
