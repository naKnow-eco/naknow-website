<template>
  <section class="roadmap" id="mission">
    <div class="chapter">
      <h2 class="chapter-title">{{ $t('home.roadmap.chapter') }}</h2>
      <svgo-ui-hatches filled class="hatches" />
    </div>
    <div class="header">
      <div class="mission">
        <h2>{{ $t("home.roadmap.title") }}</h2>
        <p>{{ $t("home.roadmap.subtitle") }}</p>
      </div>
      <div class="objectives">
        <home-components-objectives-card
          v-for="(card, key) in $tm('home.roadmap.objectives')"
          :key="key"
          :text="$rt(card)"
          :name="`${key}`"
        />
      </div>
    </div>
    <div class="graph">
      <img src="/img/roadmap.webp" width="1400" height="798" alt="Roadmap Graph" loading="lazy" />
    </div>
    <div class="full">
      <svgo-home-roadmap-background filled class="background" />
      <div class="bottom">
        <svgo-home-bottom filled class="waves" />
        <svgo-home-doted-line filled class="doted-line" />
      </div>
    </div>
  </section>
</template>

<style scoped lang="postcss">
.roadmap {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
  min-width: 0;
  overflow-x: hidden;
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

  .header {
    @add-mixin container;
    display: grid;
    grid-template-columns: minmax(15rem, 22rem) 1fr;
    gap: 4rem;
    align-items: start;

    @add-mixin media tablet {
      grid-template-columns: 1fr;
    }

    @add-mixin media mobile {
      grid-template-columns: 1fr;
    }

    .mission {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;

      h2 {
        margin: 0;
        text-transform: uppercase;
        font-size: 0.875rem;
        font-weight: 400;
        line-height: 1.6;
      }

      p {
        margin: 0;
        white-space: pre-wrap;
        font-size: 0.875rem;
        font-weight: 400;
        line-height: 1.6;
      }
    }

    .objectives {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 11rem));
      justify-content: space-evenly;
      gap: 2rem;
      align-items: start;

      @add-mixin media tablet {
        grid-template-columns: repeat(3, 1fr);
        gap: 1.5rem;
      }

      @add-mixin media mobile {
        grid-template-columns: 1fr;
      }
    }
  }

  .graph {
    width: 100%;

    img {
      width: 100%;
      height: auto;

      @add-mixin media tablet { scale: 1.1; }
      @add-mixin media mobile { scale: 1.2; }
    }
  }

  .full {
    position: relative;
    display: flex;
    width: calc(100% + 2 * $size-padding);
    margin-inline: calc(-1 * $size-padding);
    z-index: 1;

    .background {
      position: absolute;
      bottom: 1px;
      right: 0;
      height: auto;
      width: 50vw;
      z-index: -1;
    }

    .bottom {
      height: fit-content;
      width: 100vw;
      position: relative;
      bottom: -1rem;
      height: 5rem;
      overflow: hidden;

      svg {
        width: 100%;
        height: auto;
        position: absolute;
        left: 0;
      }

      .waves {
        bottom: 1rem;
      }

      .doted-line {
        bottom: 0;
      }
    }
  }
}
</style>
