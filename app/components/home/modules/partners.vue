<template>
  <section class="partners">
    <div class="content">
      <h2>{{ $t('home.partners.title') }}</h2>
      <div class="tiles">
        <home-components-partners-partner
          v-for="(partner, key) in PARTNERS"
          :key="key"
          :value="partner"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { PARTNERS } from '@/domains/partners';
</script>

<style scoped lang="postcss">
.partners {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: center;
  width: 100%;

  .content {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    align-items: center;
    width: 100%;
    @add-mixin section-padding;
  }

  h2 {
    align-self: flex-start;
  }

  .tiles {
    padding: 2rem;
    display: grid;
    gap: 4rem 8rem;
    justify-content: center;
    align-items: stretch;
    grid-template-columns: repeat(3, auto);

    @add-mixin media gt-WXGA2 {
      grid-template-columns: repeat(6, auto);
    }

    @add-mixin media tablet {
      grid-template-columns: repeat(2, auto);
    }

    @add-mixin media mobile {
      grid-template-columns: repeat(1, auto);
    }
  }
}
</style>
