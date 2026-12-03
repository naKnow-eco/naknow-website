<template>
  <section class="projects" id="projects">
    <div class="header">
      <h2>{{ $t('home.projects.title') }}</h2>
      <svgo-ui-hatches filled class="hatches" />
    </div>

    <div class="project project-first">
      <div class="text">
        <div class="project-heading">
          <span class="project-name">{{ $t('home.projects.project1.name') }}</span>
          <h3>{{ $t('home.projects.project1.subtitle') }}</h3>
        </div>
        <p class="lead">{{ $t('home.projects.project1.description') }}</p>
        <p class="details">{{ $t('home.projects.project1.details') }}</p>
      </div>
      <div class="visual">
      <img src="/img/projects-five-fantastics.png" width="4000" height="4001" alt="Illustration of the five core component families" loading="lazy" />
      </div>
    </div>

    <div class="project project-second">
      <div class="visual">
        <img src="/img/projects-data-gap.svg" width="400" height="240" alt="Periodic table illustration highlighting a data gap for critical elements" loading="lazy" />
      </div>
      <div class="text">
        <div class="project-heading">
          <span class="project-name">{{ $t('home.projects.project2.name') }}</span>
          <h3>{{ $t('home.projects.project2.subtitle') }}</h3>
        </div>
        <p class="lead">{{ $t('home.projects.project2.description') }}</p>
        <p class="details">{{ $t('home.projects.project2.details') }}</p>
      </div>
    </div>

    <div class="bottom">
      <svgo-home-doted-line filled />
      <ui-container-box color="white" class="france-2030" spacing="md">
        <svgo-naknow-full filled />
        <p>{{ $t('home.partners.france2030') }}</p>
        <svgo-home-partners-france-2030 filled />
      </ui-container-box>
    </div>
  </section>
</template>

<style scoped lang="postcss">
.projects {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rem;
  @add-mixin section-padding;

  .header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;

    h2 {
      width: auto;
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

    .home-lines {
      display: none;
    }
  }

  .project {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    gap: 3rem;
    width: 100%;
    max-width: 80rem;

    @add-mixin media tablet {
      grid-template-columns: 1fr;
    }

    @add-mixin media mobile {
      grid-template-columns: 1fr;
    }

    .text {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      color: $blue-dark;

      .project-heading {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;

        .project-name {
          font-size: $text-sm;
          font-weight: 600;
          text-transform: uppercase;
          color: $gold-dark;
        }

        h3 {
          margin: 0;
          font-size: $text-3xl;
        }
      }

      .lead {
        font-size: $text-xl;
        font-weight: 500;
        line-height: 1.5;
        margin: 0;
      }

      .details {
        font-size: $text-lg;
        line-height: 1.6;
        white-space: pre-wrap;
        margin: 0;
      }
    }

    .visual {
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        width: 100%;
        max-width: 22rem;
        height: auto;
        border-radius: $radius-xl;
      }
    }
  }

  .project-first {
    .visual {
      @add-mixin media tablet { order: -1; }
      @add-mixin media mobile { order: -1; }
    }
  }

  .project-second {
    .visual img {
      background-color: $gray-light;
    }

    .visual {
      @add-mixin media tablet { order: -1; }
      @add-mixin media mobile { order: -1; }
    }
  }

  .bottom {
    width: calc(100vw - 1rem);
    margin: 0 calc(-1 * $size-padding);
    position: relative;
    display: flex;
    justify-content: center;
    padding: 1.25rem 0;

    svg {
      position: absolute;
      top: 50%;
      left: 0;
      width: 100%;
      height: auto;
      transform: translateY(-50%);
    }

    .france-2030 {
      position: relative;
      display: flex;
      height: 4.5rem;

      &:deep(.inner-box) {
        display: flex;
        gap: 1.25rem;
        flex-direction: row;
        align-items: center;
      }

      svg {
        position: relative;
        flex-shrink: 0;
        height: 3rem;
        width: auto;
      };

      p {
        font-size: 0.8125rem;
        max-width: 24rem;
      }
    }
  }
}
</style>
