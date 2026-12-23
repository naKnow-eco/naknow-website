<template>
  <section class="executive-office" id="executive-office">
    <div class="content">
      <h2>{{ $t('home.executiveOffice.title') }}</h2>

      <ul class="members">
        <li v-for="member in EXECUTIVE_OFFICE_MEMBERS" :key="member.name" class="member">
          <div class="portrait-wrap">
            <div class="portrait">
              <nuxt-img
                :src="member.photo"
                :width="member.photoWidth"
                :height="member.photoHeight"
                :alt="member.name"
                loading="lazy"
              />
            </div>
            <a
              v-if="member.email"
              :href="`mailto:${member.email}`"
              class="portrait-badge mail-link"
              :aria-label="`Email ${member.name}`"
            >
              <svgo-social-mail filled class="badge-icon" />
            </a>
            <nuxt-link
              v-if="member.linkedInUrl"
              external
              :href="member.linkedInUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="portrait-badge linkedin-link"
              :aria-label="`${member.name} on LinkedIn`"
            >
              <svgo-social-linkedin filled class="badge-icon" />
            </nuxt-link>
          </div>
          <div class="label">
            <h3>{{ member.name }}</h3>
            <p>{{ member.role }}</p>
          </div>
        </li>
      </ul>

      <div class="statement">
        <p>{{ $t('home.executiveOffice.statement') }}</p>
        <p class="contact">{{ $t('home.executiveOffice.contact') }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { EXECUTIVE_OFFICE_MEMBERS } from '@/domains/executive-office';
</script>

<style scoped lang="postcss">
.executive-office {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  @add-mixin section-padding;

  .content {
    @add-mixin container;
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }

  h2 {
    margin: 0;
  }

  .members {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 2.5rem 1.25rem;
    width: 100%;
    margin: 0;
    padding: 0;

    @add-mixin media tablet {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    @add-mixin media mobile {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2rem 1rem;
    }
  }

  .member {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    list-style: none;
  }

  .portrait-wrap {
    position: relative;
    width: 100%;
    max-width: 11rem;

    .portrait-badge {
      position: absolute;
      bottom: -0.25rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      border: 2px solid $white-light;
      border-radius: $radius-circle;
      background-color: $blue-dark;
      color: $white-light;
      box-shadow: 0 0.25rem 0.5rem rgb(0 0 0 / 20%);
      @add-mixin transition-bounce 0.3s, 1.1;
      transition-property: transform, background-color, color;

      .badge-icon {
        width: 1.05rem;
        height: auto;
        color: inherit;
      }

      &:hover {
        background-color: $blue-light;
        color: $blue-dark;
        transform: scale(1.08);
      }

      &:focus-visible {
        outline: 0.125rem solid $gold-light;
        outline-offset: 0.125rem;
        transform: scale(1.08);
      }
    }

    .linkedin-link {
      right: -0.25rem;
    }

    .mail-link {
      left: -0.25rem;
    }
  }

  .portrait {
    width: 100%;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    border: 0.1875rem solid $blue-light;
    border-radius: $radius-circle;
    background-color: $blue-light;
    @add-mixin shadow;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .label {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.125rem;
    width: 100%;
    max-width: 11rem;
    min-height: 4.5rem;
    padding: 0.75rem 0.5rem;
    border-radius: $radius-lg;
    background-color: $blue-dark;
    text-align: center;
    @add-mixin shadow;

    h3 {
      font-size: $text-md;
      font-weight: 600;
      line-height: 1.25;
      color: $white-light;
    }

    p {
      font-size: $text-sm;
      line-height: 1.3;
      color: $gold-light;
    }
  }

  .statement {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    align-self: center;
    max-width: 46rem;
    text-align: center;
    color: $blue-dark;

    p {
      margin: 0;
      font-size: clamp(1.0625rem, 1.7vw, 1.25rem);
      line-height: 1.5;
      text-wrap: balance;
    }

    .contact {
      font-weight: 600;
    }
  }
}
</style>
