<template>
  <section class="goal" id="outputs">
    <div class="chapter">
      <h2 class="chapter-title">{{ $t('header.links.outputs') }}</h2>
      <svgo-ui-hatches filled class="hatches" />
    </div>
    <div class="open">
      <h2>{{ $t("home.goal.title") }}</h2>
      <ui-container-box class="description-card" color="white" spacing="lg">
        <h3>{{ $t("home.goal.open.title") }}</h3>
        <ul>
          <li v-for="(item, key) in $tm('home.goal.open.values')" :key="key">
            {{ $rt(item) }}
          </li>
        </ul>
      </ui-container-box>
      <div class="images">
        <img src="/img/manufacturing.webp" width="600" height="400" alt="Ruan Richard Rodrigues | unsplash.com" loading="lazy" />
        <img src="/img/circuit.webp" width="600" height="400" alt="Anne Nygård | unsplash.com" loading="lazy" />
        <img src="/img/outputs-components.jpg" width="1920" height="1920" alt="Close-up of power transistors on a printed circuit board" loading="lazy" />
      </div>
    </div>
    <div class="content">
      <ui-container-box class="models" color="white" spacing="lg">
        <h3>{{ $t('home.goal.models.title') }}</h3>
        <ul>
          <li v-for="(item, key) in $tm('home.goal.models.values')" :key="key">
            {{ $rt(item) }}
          </li>
        </ul>
      </ui-container-box>
      <div class="goal-points">
        <ui-container-box class="dataset" color="light" spacing="lg">
          <h3>{{ $t("home.goal.dataset.title") }}</h3>
          <ul>
            <li
              v-for="(item, key) in $tm('home.goal.dataset.values')"
              :key="key"
            >
              {{ $rt(item) }}
            </li>
          </ul>
          <div class="dataset-links">
            <ui-button-external-link translation="home.goal.dataset.knowledge" variant="gold" />
            <ui-button-external-link translation="home.goal.dataset.environmental" variant="gold" />
          </div>
        </ui-container-box>
      </div>
      <div class="earth-wrapper">
        <ui-icon-lines class="earth-hatches" color="gold" :scale="0.28" />
        <svgo-home-goal-earth filled class="earth" />
      </div>
      <ui-icon-lines class="background" color="blue" />
    </div>
  </section>
</template>

<style scoped lang="postcss">
.goal {
  width: 100%;
  display: flex;
  position: relative;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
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

  .open {
    position: relative;
    width: 100%;
    max-width: 80rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    padding-left: 0;

    ul li {
      list-style-position: outside;
    }

    h2 {
      font-weight: 300;
    }

    .description-card {
      align-self: flex-start;
      z-index: 1;
    }

    .images {
      position: relative;
      width: 100%;
      top: clamp(-6rem, -6vw, -3rem);
      padding: 0 clamp(0rem, 4vw, 4rem);
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      justify-content: center;
      gap: clamp(1rem, 2vw, 2rem);
      margin-bottom: clamp(-6rem, -6vw, -3rem);

      @add-mixin media mobile-tablet {
        top: 0;
        margin-bottom: 2rem;
        grid-template-columns: 1fr;
        row-gap: 1rem;
      }

      @add-mixin media lt-SVGA {
        z-index: 1;
      }

      img {
        width: 100%;
        border-radius: $radius-lg;
        aspect-ratio: 1 / 1;
        flex-shrink: 1;
        object-fit: cover;
        @add-mixin shadow;
      }
    }
  }

  .content {
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    padding-left: 0;

    ul li {
      list-style-position: outside;
    }

    .models {
      position: absolute;
      right: max(calc(14vw - 6rem), 0rem);
      top: clamp(-6rem, -6vw, -3rem);
      width: min(30rem, 90%);
      z-index: 3;

      @add-mixin media mobile-tablet {
        position: relative;
        right: 0;
        top: 0;
        width: 90%;
        margin: 0 auto 2rem;
      }
    }

    .goal-points {
      width: 100%;
      display: flex;
      flex-direction: column;
      position: relative;
      height: calc(56rem - 52vw);

      @add-mixin media mobile-tablet {
        height: auto;
      }

      .dataset {
        position: absolute;
        width: clamp(40%, 28rem, 90%);
        z-index: 2;
        top: calc(14rem - 4vw);
        left: $size-padding;

        h3 {
          color: $white-light;
        }

        .dataset-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 1.25rem;
        }
      }
    }

    .earth-wrapper {
      align-self: flex-end;
      position: relative;
      width: 30%;
      z-index: 2;

      .earth {
        position: relative;
        width: 100%;
        height: auto;
        z-index: 1;
      }

      .earth-hatches {
        position: absolute;
        top: -3rem;
        left: -3.5rem;
        width: 10rem;
        height: 12rem;
        z-index: 0;
      }
    }

    .background {
      position: absolute;
      top: -12rem;
      left: 0;
      width: clamp(50%, 28rem, 80%);
      height: calc(100% + 8rem);
      z-index: $z-background;
      opacity: 0.4;
    }
  }
}
</style>
