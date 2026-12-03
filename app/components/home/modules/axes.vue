<template>
  <section class="axes" id="methods">
    <div class="chapter">
      <h2 class="chapter-title">{{ $t('header.links.methods') }}</h2>
      <svgo-ui-hatches filled class="hatches" />
    </div>
    <div class="maps">
      <img src="/img/europe-map.svg" alt="Map of Europe" class="europe" />
      <nuxt-img src="/img/methods-schema.png" alt="LCA workflow diagram: literature research and existing models feeding parametric LCA models, refined by laboratory experiments" />
    </div>
    <h2>{{ $t('home.axes.title') }}</h2>
    <div class="tiles">
      <template v-for="(item, key) in items" :key="key">
        <div class="tile">
          <h3>{{ $rt(item) }}</h3>
          <svgo-ui-hatches filled class="hatches" />
        </div>
        <template v-if="key < items.length - 1">
          <svgo-icon-compare-left-right class="arrows" filled />
        </template>
      </template>
    </div>
  </section>
</template>

<script lang="ts" setup>
const items = computed(() => $tm('home.axes.values') as string[]);

</script>

<style scoped lang="postcss">
.axes {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4rem;
  @add-mixin section-padding;

  .chapter {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;

    .chapter-title {
      margin: 0;
      align-self: center;
      font-weight: 700;
      text-transform: uppercase;
      text-align: center;
      color: $blue-dark;
    }

    .hatches {
      width: clamp(11rem, 17vw, 17rem);
      height: auto;
      color: $blue-light;
    }
  }

  .maps {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 4rem;
    width: 100%;
    @add-mixin container;

    .europe {
      width: 32%;
      height: auto;
      flex-shrink: 0;
    }

    img {
      width: 55%;
      height: auto;
    }

    @add-mixin media tablet {
      flex-direction: column;
      align-items: center;

      .europe { width: 45%; }
      img { width: 80%; }
    }
  }

  > h2 {
    align-self: flex-start;
  }

  .tiles {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 3rem;
    padding-left: clamp(0.5rem, 3vw, 2rem);
    padding-right: clamp(0.5rem, 3vw, 2rem);

    .tile {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      max-width: 20rem;

      h3 {
        margin: 0;
        font-size: 1rem;
        text-transform: uppercase;
        color: $blue-dark;
      }

      .hatches {
        width: clamp(9rem, 13vw, 13rem);
        height: auto;
        color: $blue-light;
      }
    }

    .arrows {
      width: 2rem;
      height: 2rem;
      flex-shrink: 0;
    }

    @add-mixin media tablet {
      flex-direction: column;
      gap: 1.5rem;
      align-items: flex-start;

      .arrows { transform: rotate(90deg); }
    }

    @add-mixin media mobile {
      flex-direction: column;
      gap: 1.5rem;
      align-items: flex-start;

      .arrows { transform: rotate(90deg); }
    }
  }
}
</style>
