<template>
  <header :class="['header-mobile', { open: opened }]">
    <div class="menu">
      <img class="logo" src="/naknow.svg" width="110" height="69" alt="naknow logo" />
      <span
        class="menu-icon"
        @click="opened = !opened"
      >
        <svgo-navigation-header-menu filled />
      </span>
    </div>
    <transition name="links">
      <div v-if="opened" class="links">
        <ul class="list-links">
          <li v-for="link in links" :key="link.href" class="link">
            <navigation-components-page-link
              :to="link.href"
              :external="link.external"
              @click.native="opened = false"
            >
              {{ link.name }}
            </navigation-components-page-link>
            <ul v-if="link.subLinks" class="sub-links">
              <li v-for="subLink in link.subLinks" :key="subLink.href" class="sub-link">
                <navigation-components-page-link :to="subLink.href" :external="subLink.external">
                  {{ subLink.name }}
                </navigation-components-page-link>
                <span class="tree">┘</span>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { NAV_LINKS } from '~/domains/navigation';

const opened = ref(false);

const links = computed(() => NAV_LINKS.map((link) => ({
  ...link,
  name: $t(link.name),
  href: $te(link.href) ? $t(link.href) : link.href,
  subLinks: link.subLinks?.map((subLink) => ({
    ...subLink,
    name: $t(subLink.name),
    href: $te(subLink.href) ? $t(subLink.href) : subLink.href,
  })),
})));
</script>

<style scoped lang="postcss">
.header-mobile {
  display: flex;
  flex-direction: column;
  width: 100%;
  z-index: $z-header;
  position: relative;
  background-color: $white-light;

  .menu {
    width: 100%;
    height: 3rem;
    padding: 0 2rem;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .links {
    transition: max-height 0.5s ease;
    background-color: $white-light;
    max-height: 40rem;
    overflow: hidden;
    box-sizing: border-box;

    .list-links {
      width: 100%;
      flex: 1;
      display: inline-flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 1.5rem;
      padding: 1.25rem 1.25rem 3rem;
    }

    .sub-links {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 0.5rem;
      margin-right: 1rem;

      .sub-link {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 0.5rem;

        .tree {
          font-size: 1.5rem;
          color: $gold-dark;
        }
      }
    }

    li {
      list-style: none;
      text-align: right;
    }
  }

  .menu-icon {
    display: inline-flex;
    width: 2rem;
    height: 2rem;
    color: $blue-dark;
    cursor: pointer;
    transition: transform 0.3s ease;
    transform: rotate(90deg);

    svg {
      width: 100%;
      height: 100%;
      transform: translateY(0.125rem);
    }

  }

  .logo {
    height: 5.5rem;
    transform: translateY(1.75rem);
    background-color: $white-light;
    border-radius: $radius-lg;
    padding: 0.625rem 1rem 1rem;
    box-shadow: 1.125rem 1.125rem 1.875rem 0 rgba(134, 170, 192, 0.3);
    z-index: 1;
  }

  &.open {
    .menu-icon {
      transform: rotate(90deg) scaleX(-1);
    }
  }
}

.links {
  &-enter-from,
  &-leave-to {
    max-height: 0 !important;
  }
}
</style>
