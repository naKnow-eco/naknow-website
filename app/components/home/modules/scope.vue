<template>
  <section class="scope">
    <div class="header">
      <ui-icon-lines color="blue" />
      <h1>{{ $t('home.scope.title') }}</h1>
      <ui-icon-lines color="blue" />
    </div>
    <svgo-home-scope-hr class="hr" filled />
    <div class="content">
      <h2>{{ $t('home.scope.knowledge.title') }}</h2>
      <p>{{ $t('home.scope.knowledge.description') }}</p>
    </div>
    <div class="more">
      <home-components-scope-details />
      <svgo-home-scope-background filled class="background" />
      <svgo-home-bottom filled class="background-bottom" />
      <svgo-home-doted-line filled class="separator-bottom" />
    </div>
    <div class="equipments">
      <img src="/img/equipment-optical.webp" width="320" height="424" alt="" loading="lazy" />
      <img src="/img/equipment-display.webp" width="320" height="381" alt="" loading="lazy" />
      <img src="/img/equipment-pcb.webp" width="320" height="241" alt="" loading="lazy" />
      <img src="/img/equipment-hdd.webp" width="320" height="219" alt="" loading="lazy" />
      <img src="/img/equipment-wafer.webp" width="320" height="375" alt="" loading="lazy" />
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
    align-items: center;
    gap: 1rem;
    width: 100%;
    justify-content: stretch;

    h1 {
      color: $blue-dark;
      width: max(33%, 16rem);
    }

    .home-lines {
      flex: 1;
      height: 6rem;
      color: $blue-light;
    }
  }

  .hr {
    margin-top: 2rem;
    margin-bottom: 6rem;
    width: 100%;
    height: auto;
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    align-self: flex-start;
    color: $blue-dark;
    @add-mixin container;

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
    padding-top: 2rem;
    padding-bottom: 8rem;
    width: 100%;
    justify-content: center;
    align-items: center;

    .background {
      position: absolute;
      bottom: 0;
      left: -6rem;
      height: auto;
      width: clamp(32rem, 50vw, 52rem);
      z-index: -1;
    }

    .background-bottom {
      position: absolute;
      bottom: -1px;
      left: 50%;
      transform: translateX(-50%);
      height: auto;
      width: 100vw;
      z-index: -1;
    }

    .separator-bottom {
      position: absolute;
      bottom: -1.125rem;
      left: 50%;
      transform: translateX(-50%);
      height: auto;
      width: 100vw;
      z-index: -1;
    }
  }

  .equipments {
    display: flex;
    padding: 1.5rem;
    justify-content: space-around;
    align-items: center;
    flex-wrap: wrap;
    width: clamp(65%, 52rem, 100%);
    transform: translateY(-60%);
    gap: 1rem;
    background-color: $blue-dark;
    border-radius: $radius-3xl;

    img {
      width: max(4rem, 12%);
      height: auto;
    }
  }
}

</style>
