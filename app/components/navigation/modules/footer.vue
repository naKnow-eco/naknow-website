<template>
  <footer>
    <div>
      <svgo-naknow-full filled class="naknow-logo" />
    </div>
    <div>
      <p class="copyright">{{ $t('footer.copyright') }}</p>
    </div>
    <div>
      <nuxt-link to="#about">{{ $t('action.goToTop') }}</nuxt-link>
    </div>
    <img src="/img/footer-lines.webp" width="2560" height="398" alt="" loading="lazy" class="background" />
  </footer>
</template>

<style scoped lang="postcss">
footer {
  display: flex;
  position: relative;
  flex-direction: row;
  align-items: stretch;
  justify-content: space-between;
  gap: 2rem;
  color: $white-light;

  padding: 2rem;

  @add-mixin gradient bottom right, 33%;
  overflow: hidden;

  & > div {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    justify-content: flex-end;
    width: 20rem;
    z-index: 1;

    &:nth-child(1) { align-items: flex-start; }
    &:nth-child(2) { align-items: center; text-align: center; }
    &:nth-child(3) { align-items: flex-end; }

    .naknow-logo {
      width: 10rem;
      height: auto;

      /* white text variant for the dark footer (gold accents keep their fill) */
      :deep([fill='#023758']) {
        fill: $white-light;
      }
    }

    .copyright {
      white-space: pre;
    }
  }

  .background {
    position: absolute;
    inset: 0;
    width: auto;
    height: 100%;
  }
}
</style>
