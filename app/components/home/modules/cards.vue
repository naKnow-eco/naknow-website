<template>
  <div class="cards">
    <home-components-cards-card
      v-for="(card, key) in $tm('home.cards')"
      :key="key"
      :text="$rt(card)"
      :name="`${key}`"
    />
  </div>
</template>

<style scoped lang="postcss">
.cards {
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  align-items: stretch;
  flex-wrap: wrap;
  width: 100%;
  gap: 6rem;
  padding: 0 4rem;
  margin-top: -0.5rem;
  position: relative;
  z-index: 1;

  @add-mixin media mobile {
    padding-top: 3rem;
    flex-direction: column;
    gap: 8rem;
    align-items: center;
  }

  @add-mixin media tablet {

  }

  @media (prefers-reduced-motion: no-preference) {
    & > * {
      animation: card-in 400ms cubic-bezier(0.23, 1, 0.32, 1) both;

      &:nth-child(2) { animation-delay: 60ms; }
      &:nth-child(3) { animation-delay: 120ms; }
    }
  }
}

@keyframes card-in {
  from {
    opacity: 0;
    transform: translateY(0.75rem);
  }
}
</style>
