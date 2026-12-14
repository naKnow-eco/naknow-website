<template>
  <footer>
    <div>
      <svgo-naknow-full filled class="naknow-logo" />
      <div class="contact">
        <div class="social">
          <nuxt-link to="https://www.linkedin.com/company/naknow-eco" target="_blank" aria-label="LinkedIn"><svgo-social-linkedin filled class="social-icon" /></nuxt-link>
          <span> | </span>
          <nuxt-link to="mailto:contact@naknow.eco">contact@naknow.eco</nuxt-link>
        </div>
        <address>EPFL Innovation Park, Building C, 1015, Lausanne, Switzerland</address>
      </div>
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
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  position: relative;
  align-items: end;
  gap: 2rem;
  color: $white-light;

  padding: 2rem;

  @add-mixin gradient bottom right, 33%;
  overflow: hidden;

  & > div {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    z-index: 1;

    &:nth-child(1) { align-items: flex-start; }
    &:nth-child(2) { align-items: center; text-align: center; }
    &:nth-child(3) { align-items: flex-end; }

    .naknow-logo {
      width: 10rem;
      height: auto;
    }

    .copyright {
      white-space: pre;
    }

    .contact {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 1rem;
    }

    address {
      @add-mixin p;
      flex: 1 1 16rem;
      font-style: normal;

      @add-mixin media mobile {
        flex-basis: 100%;
      }
    }

    .social {
      display: flex;
      gap: 1rem;
      align-items: center;

      .social-icon {
        width: 2rem;
        height: auto;
      }
    }
  }

  .background {
    position: absolute;
    inset: 0;
    width: auto;
    height: 100%;
  }

  @add-mixin media mobile {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;

    & > div:nth-child(n) {
      align-items: flex-start;
      text-align: start;
    }
  }
}
</style>
