<template>
  <section class="contact" id="contact">
    <div class="header">
      <h2>{{ $t('home.contact.title') }}</h2>
      <p>{{ $t('home.contact.description') }}</p>
    </div>

    <ui-container-box color="white" class="contact-card" spacing="lg">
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
  @add-mixin section-padding;

  .header {
    width: 100%;
    max-width: 80rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    h2 {
      width: 100%;
      text-align: start;
    }

    p {
      max-width: 60rem;
    }
  }

  .contact-card {
    width: 100%;
    max-width: 80rem;

    :deep(.inner-box) {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }

    p {
      max-width: 60rem;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.5rem;

      .mail {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.5rem 1rem;
        background-color: $blue-dark;
        color: $white-light;
        border-radius: $radius-lg;
        @add-mixin shadow;

        @add-mixin transition-bounce 0.4s, 1.1;
        transition-property: all;

        .mail-icon {
          width: 1.25rem;
          height: auto;
        }

        &:hover {
          background-color: $blue-light;
          color: $blue-dark;
          scale: 1.05;
        }
        &:focus {
          outline-color: $gold-light;
          scale: 1.05;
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
      }
    }
  }
}
</style>
