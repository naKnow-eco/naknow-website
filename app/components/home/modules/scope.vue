<template>
  <section class="scope">
    <div class="header">
      <h1>{{ $t('home.scope.title') }}</h1>
      <svgo-ui-hatches filled class="hatches" />
    </div>
    <div class="body">
      <div class="content">
        <h2>{{ $t('home.scope.knowledge.title') }}</h2>
        <p>{{ $t('home.scope.knowledge.description') }}</p>
      </div>
      <div class="more">
        <home-components-scope-details />
        <svgo-home-scope-background filled class="background" />
      </div>
    </div>
    <div class="equipments-row">
      <svgo-home-doted-line filled class="separator-bottom" />
      <div class="equipments">
        <img src="/img/equipment-optical.webp" width="320" height="424" alt="" loading="lazy" />
        <img src="/img/equipment-display.webp" width="320" height="381" alt="" loading="lazy" />
        <img src="/img/equipment-pcb.webp" width="320" height="241" alt="" loading="lazy" />
        <img src="/img/equipment-hdd.webp" width="320" height="219" alt="" loading="lazy" />
        <img src="/img/equipment-wafer.webp" width="320" height="375" alt="" loading="lazy" />
      </div>
    </div>
  </section>
</template>

<style scoped lang="postcss">
.scope {
  @add-mixin section-padding;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  .header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;

    h1 {
      color: $blue-dark;
      font-weight: 700;
      text-transform: uppercase;
      text-align: center;
      width: auto;
    }

    .hatches {
      width: clamp(11rem, 17vw, 17rem);
      height: auto;
      color: $blue-light;
    }
  }

  .body {
    display: grid;
    grid-template-columns: minmax(20rem, 1.1fr) 1fr;
    gap: 4rem;
    align-items: center;
    width: 100%;
    @add-mixin container;

    @add-mixin media tablet {
      grid-template-columns: 1fr;
    }

    @add-mixin media mobile {
      grid-template-columns: 1fr;
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    align-self: center;
    color: $blue-dark;

    h2 {
      font-size: $text-2xl;
    }

    p {
      white-space: pre-wrap;
      text-wrap: wrap;
    }
  }

  .more {
    position: relative;
    display: flex;
    width: 100%;
    justify-content: flex-end;
    align-items: center;
    padding-top: 6rem;
    padding-right: 8rem;
    padding-bottom: 4rem;

    @add-mixin media mobile-tablet {
      justify-content: center;
      padding-right: 0;
      padding-bottom: 9rem;
    }

    @add-mixin media tablet {
      padding-right: 3rem;
      justify-content: center;
    }

    @add-mixin media mobile {
      padding-right: 0;
      justify-content: center;
    }

    .background {
      position: absolute;
      bottom: 2rem;
      left: -1rem;
      height: auto;
      width: clamp(13rem, 20vw, 20rem);
      z-index: -1;
    }
  }

  .equipments-row {
    position: relative;
    display: flex;
    justify-content: center;
    width: 100%;
    margin-top: 3rem;

    .separator-bottom {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      height: auto;
      width: 100vw;
    }
  }

  .equipments {
    display: flex;
    padding: 1.25rem 2rem;
    justify-content: space-around;
    align-items: center;
    flex-wrap: wrap;
    width: clamp(20rem, 42vw, 33rem);
    gap: 1rem;
    background-color: $blue-dark;
    border-radius: $radius-3xl;
    position: relative;
    z-index: 1;

    svg {
      width: max(4rem, 12%);
      height: auto;
      color: $blue-light;
    }

    img {
      height: clamp(2rem, 3.2vw, 3rem);
      width: auto;
    }
  }
}

</style>
