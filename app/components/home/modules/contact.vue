<template>
  <section class="contact" id="contact">
    <div class="header">
      <h2>{{ $t('home.contact.title') }}</h2>
      <svgo-ui-hatches filled class="hatches" />
    </div>

    <svgo-home-scope-background filled class="wave" />

    <ui-container-box color="white" class="contact-card" spacing="lg">
      <p class="intro">{{ $t('home.contact.description') }}</p>
      <p>{{ $t('home.contact.message.text') }}</p>

      <div class="actions">
        <a
          :href="`mailto:${$t('home.contact.message.email.address')}`"
          class="mail"
        >
          <svgo-social-mail filled class="mail-icon" />
          <span>{{ $t('home.contact.message.email.address') }}</span>
        </a>

        <ui-button-external-link translation="home.contact.message.linkedin" />
      </div>
    </ui-container-box>
  </section>
</template>

<style scoped lang="postcss">
.contact {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  position: relative;
  @add-mixin section-padding;

  .header {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;

    h2 {
      width: auto;
      align-self: center;
      text-align: center;
      font-weight: 700;
      text-transform: uppercase;
      color: $blue-dark;
    }

    .hatches {
      width: clamp(11rem, 17vw, 17rem);
      height: auto;
      color: $blue-light;
    }
  }

  .wave {
    position: absolute;
    left: 0;
    bottom: -4rem;
    width: clamp(20rem, 30vw, 34rem);
    height: auto;
    z-index: $z-background;
  }

  .contact-card {
    width: 100%;
    max-width: 40rem;

    :deep(.inner-box) {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }

    .intro {
      font-weight: 700;
      color: $blue-dark;
      max-width: 60rem;
      margin: 0;
    }

    p {
      max-width: 60rem;
      margin: 0;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.5rem;
      margin-top: 1rem;

      @add-mixin media mobile {
        justify-content: center;
      }

      .mail {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.5rem 1rem;
        background-color: $white-light;
        color: $blue-dark;
        border-radius: $radius-lg;
        text-decoration: underline;
        @add-mixin shadow;

        @add-mixin transition-bounce 0.4s, 1.1;
        transition-property: all;

        .mail-icon {
          display: none;
        }

        &:hover {
          background-color: $gold-light;
          scale: 1.05;
        }
        &:focus {
          outline-color: $gold-light;
          scale: 1.05;
        }
        &:active {
          transform: scale(0.97);
          transition-duration: 160ms;
        }
      }

      :deep(.external-link) {
        padding: 0.5rem 1rem;
        background-color: $blue-dark;
        color: $white-light;
        border-radius: $radius-lg;
        @add-mixin shadow;

        @add-mixin transition-bounce 0.4s, 1.1;
        transition-property: all;

        &:hover {
          background-color: $blue-light;
          color: $blue-dark;
          scale: 1.05;
        }
        &:focus {
          outline-color: $gold-light;
          scale: 1.05;
        }
        &:active {
          transform: scale(0.97);
          transition-duration: 160ms;
        }
      }
    }
  }
}
</style>
