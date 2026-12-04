<template>
  <section class="events" id="events">
    <div class="content">
      <div class="chapter">
        <h2>{{ $t('home.events.title') }}</h2>
        <svgo-ui-hatches filled class="hatches" />
      </div>

      <div v-if="upcoming.length > 0" class="group">
        <h3>{{ $t('home.events.upcoming') }}</h3>
        <ul class="event-list">
          <li v-for="event in upcoming" :key="event.linkedInUrl" class="event-item">
            <nuxt-link
              external
              :href="event.linkedInUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="event-card"
            >
              <time :datetime="event.date">{{ formatDate(event.date) }}</time>
              <span class="event-title">
                {{ event.title }}
                <svgo-social-linkedin filled class="linkedin-icon" />
              </span>
            </nuxt-link>
          </li>
        </ul>
      </div>

      <div v-if="past.length > 0" class="group">
        <h3>{{ $t('home.events.past') }}</h3>
        <ul class="event-list">
          <li v-for="event in past" :key="event.linkedInUrl" class="event-item">
            <nuxt-link
              external
              :href="event.linkedInUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="event-card"
            >
              <time :datetime="event.date">{{ formatDate(event.date) }}</time>
              <span class="event-title">
                {{ event.title }}
                <svgo-social-linkedin filled class="linkedin-icon" />
              </span>
            </nuxt-link>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { upcoming, past } = useEvents();

const formatDate = (date: string): string =>
  new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
</script>

<style scoped lang="postcss">
.events {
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

  .chapter {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;

    h2 {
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

  .group {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;

    h3 {
      margin: 0;
      font-size: 1.25rem;
    }
  }

  .event-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    list-style: none;
    padding: 0;
    margin: 0;

    @add-mixin media mobile {
      grid-template-columns: 1fr;
    }
  }

  .event-item {
    display: flex;
  }

  .event-card {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 1rem;
    background-color: $white-light;
    color: $blue-dark;
    border-radius: $radius-lg;
    @add-mixin shadow;

    transition:
      scale 0.3s cubic-bezier(0.175, 0.9, 0.3, 1.1),
      transform 160ms cubic-bezier(0.175, 0.9, 0.3, 1.1),
      box-shadow 0.3s ease;

    @media (hover: hover) {
      &:hover {
        scale: 1.02;
      }
    }

    &:focus { outline-color: $gold-light; scale: 1.02; }

    &:active {
      transform: scale(0.97);
      transition-duration: 160ms;
    }

    time {
      font-size: 0.875rem;
      color: $blue-dark;
      font-weight: 500;
    }

    .event-title {
      display: inline-flex;
      align-items: flex-start;
      gap: 0.75rem;
      font-weight: 500;
      min-width: 0;
      overflow-wrap: anywhere;
    }

    .linkedin-icon {
      flex-shrink: 0;
      width: 1.25rem;
      height: auto;
      color: $blue-light;
    }
  }
}
</style>
