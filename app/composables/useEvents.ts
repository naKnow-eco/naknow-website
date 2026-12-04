import { EVENTS } from '@/domains/events';
import {
  EVENTS_WORST,
  EVENTS_EMPTY,
  EVENTS_ONE,
  EVENTS_MANY,
} from '@/domains/events/constants/events.worst';

/**
 * Dev-only data toggle: append `?data=worst|empty|one|many` to the URL to
 * render worst-case event fixtures. Gated behind the dev environment so it
 * can never reach production.
 */
const useEventData = () => {
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    const mode = new URLSearchParams(window.location.search).get('data');
    if (mode === 'worst') return EVENTS_WORST;
    if (mode === 'empty') return EVENTS_EMPTY;
    if (mode === 'one') return EVENTS_ONE;
    if (mode === 'many') return EVENTS_MANY;
  }
  return EVENTS;
};

export const useEvents = () => {
  const today = new Date();
  const events = useEventData();

  const upcoming = computed(() =>
    events
      .filter(event => new Date(event.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
  );

  const past = computed(() =>
    events
      .filter(event => new Date(event.date) < today)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
  );

  return { upcoming, past };
};
