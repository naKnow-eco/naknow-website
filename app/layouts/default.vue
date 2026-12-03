<template>
  <div class="layout">
    <div class="header-slot-desktop">
      <navigation-modules-header>
        <slot name="header" />
      </navigation-modules-header>
    </div>
    <div class="header-slot-mobile">
      <navigation-modules-header-mobile>
        <slot name="header" />
      </navigation-modules-header-mobile>
    </div>
    <main>
      <slot />
    </main>
    <navigation-modules-footer>
      <slot name="footer" />
    </navigation-modules-footer>
  </div>
</template>

<style scoped lang="postcss">
.layout {
  display: flex;
  flex-direction: column;
  color: $blue-dark;
  overflow-x: clip;

  & > main {
    /* overflow-x: hidden; */
  }

  .header-slot-desktop,
  .header-slot-mobile {
    position: sticky;
    top: 0;
    z-index: $z-header;
  }
}

.header-slot-mobile {
  display: none;
}

@add-mixin media mobile-tablet {
  .header-slot-desktop {
    display: none;
  }

  .header-slot-mobile {
    display: block;
  }
}
</style>
