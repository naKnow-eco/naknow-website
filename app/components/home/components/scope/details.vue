<template>
  <div class="details-wrapper">
    <div class="details">
      <ui-container-box
        class="box-1"
        color="dark"
        spacing="md"
      >
        <h3>{{ $t('home.scope.details.title') }}</h3>
      </ui-container-box>
      <img src="/img/hand.webp" width="342" height="401" alt="Niek Doup | unsplash.com" loading="lazy" />
      <div class="background" />
      <ui-container-box
        class="box-2"
        color="white"
        border="gold"
        spacing="md"
        shadow-line="blue"
      >
        <ul>
          <li v-for="(item, key) in $tm('home.scope.details.values')" :key="key">
            {{ $rt(item) }}
          </li>
        </ul>
      </ui-container-box>
    </div>
  </div>
</template>

<style scoped lang="postcss">
.details-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding-top: 4rem;
  padding-bottom: 5rem;
}

.details {
  position: relative;
  width: clamp(14rem, 19.5vw, 15.625rem);
  aspect-ratio: 1 / 1;

  img {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    scale: 0.9;
    transform-origin: bottom left;
    height: auto;
    border-bottom-left-radius: calc($radius-xl / 1.08);
    z-index: 1;
  }

  .background {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: $gray-light;
    z-index: 0;
    border-radius: $radius-xl;
  }

  .box-1.box {
    width: clamp(11rem, 14vw, 14rem);
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    transform: translate(-25%, -40%);
    z-index: 2;
    container-type: inline-size;

    h3 {
      font-size: 0.8125rem;
      text-transform: uppercase;
      color: $white-light;
      line-height: 1.35;
      text-align: end;
      margin: 0;
    }
  }

  .box-2.box {
    position: absolute;
    bottom: -3rem;
    right: -7.5rem;
    width: clamp(12rem, 19.5vw, 15.625rem);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1;
    container-type: inline-size;

    @add-mixin media tablet {
      right: -1.5rem;
      bottom: -2.5rem;
      width: 12rem;
    }

    @add-mixin media mobile {
      right: -0.5rem;
      bottom: -2.5rem;
      width: 11rem;
    }

    ul {
      list-style-position: inside;
      padding: 0;
      margin: 0;

      li {
        font-size: 0.8125rem;
      }
    }
  }

  @add-mixin media tablet {
    .box-2.box {
      transform: translate(50%, 90%);
    }
  }

  @add-mixin media mobile {
    .box-2.box {
      transform: translate(6vw, 90%);

      &:deep(.shadow-line) {
        top: -2rem;
        right: -1rem;
        left: inherit;
      }
    }
  }
}
</style>
