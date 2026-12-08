<template>
  <section class="members">
    <div class="content">
      <h2>{{ $t('home.members.title') }}</h2>
    </div>
    <div
      ref="marquee"
      class="marquee"
      :class="{ dragging }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @click.capture="onClickCapture"
    >
      <div ref="track" class="track">
        <div class="group">
          <home-components-members-member
            v-for="(member, key) in MEMBERS"
            :key="key"
            :value="member"
          />
        </div>
        <div class="group" aria-hidden="true">
          <home-components-members-member
            v-for="(member, key) in MEMBERS"
            :key="key"
            :value="member"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { MEMBERS } from '@/domains/members';

/* Duration (in ms) for the track to travel its own half-width,
   matching the previous 30s CSS animation. */
const LOOP_MS = 30000;

/* Movement (in px) before a press becomes a drag; below that it's a click */
const DRAG_THRESHOLD = 5;

const marquee = ref<HTMLElement | null>(null);
const track = ref<HTMLElement | null>(null);

const offset = ref(0);
const dragging = ref(false);

let halfWidth = 0;
let pressed = false;
let startX = 0;
let startOffset = 0;
let suppressClick = false;
let rafId = 0;
let lastTime = 0;
let reducedMotion: MediaQueryList | null = null;
let observer: ResizeObserver | null = null;

function measure() {
  if (track.value) {
    halfWidth = track.value.scrollWidth / 2;
  }
}

function wrap(value: number) {
  if (halfWidth <= 0) return value;
  return ((value % halfWidth) + halfWidth) % halfWidth - halfWidth;
}

function step(time: number) {
  if (!lastTime) lastTime = time;
  const delta = time - lastTime;
  lastTime = time;

  const autoScroll = !dragging.value && !reducedMotion?.matches;
  if (autoScroll && halfWidth > 0) {
    offset.value = wrap(offset.value - (delta / LOOP_MS) * halfWidth);
  }

  if (track.value) {
    track.value.style.transform = `translateX(${offset.value}px)`;
  }

  rafId = requestAnimationFrame(step);
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return;
  pressed = true;
  dragging.value = false;
  suppressClick = false;
  startX = event.clientX;
  startOffset = offset.value;
}

function onPointerMove(event: PointerEvent) {
  if (!pressed) return;
  const dx = event.clientX - startX;
  if (!dragging.value) {
    if (Math.abs(dx) < DRAG_THRESHOLD) return;
    dragging.value = true;
    marquee.value?.setPointerCapture(event.pointerId);
  }
  offset.value = wrap(startOffset + dx);
}

function onPointerUp(event: PointerEvent) {
  if (!pressed) return;
  pressed = false;
  if (!dragging.value) return;
  dragging.value = false;
  offset.value = wrap(offset.value);
  suppressClick = true;
  marquee.value?.releasePointerCapture(event.pointerId);
}

/* A drag that ends on a logo must not navigate; a plain click passes through */
function onClickCapture(event: MouseEvent) {
  if (!suppressClick) return;
  event.preventDefault();
  event.stopPropagation();
  suppressClick = false;
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  measure();
  observer = new ResizeObserver(measure);
  if (track.value) observer.observe(track.value);

  rafId = requestAnimationFrame(step);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId);
  observer?.disconnect();
});
</script>

<style scoped lang="postcss">
.members {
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

    h2 {
      align-self: flex-start;
    }
  }

  .marquee {
    width: 100%;
    overflow: hidden;
    /* Fade the logos out at both edges instead of hard-cutting them */
    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    cursor: grab;
    /* Keep vertical page scroll on touch; horizontal drags come to us */
    touch-action: pan-y;
    user-select: none;
  }

  .marquee.dragging {
    cursor: grabbing;
  }

  .track {
    display: flex;
    width: max-content;
    will-change: transform;
  }

  /* Two identical groups: offsetting the track by one half-width loops seamlessly */
  .group {
    display: flex;
    align-items: center;
    gap: 8rem;
    padding-right: 8rem;
  }

  @add-mixin media mobile {
    .group {
      gap: 5rem;
      padding-right: 5rem;
    }
  }
}
</style>
