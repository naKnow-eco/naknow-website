import type { Event } from '@/domains/events';

/**
 * Dev-only worst-case fixtures for the events list, behind the
 * `?data=` URL param (see useEvents.ts). Never rendered in production.
 * Values are plausible real-world shapes, not random nonsense.
 */
export const EVENTS_WORST: Event[] = [
  {
    date: '2027-03-15',
    title:
      'naKnow at the International Conference on Life Cycle Assessment and Sustainable Digital Transformation — joint keynote, panel discussion and live Q&A with the working groups',
    linkedInUrl:
      'https://www.linkedin.com/feed/update/urn:li:activity:7515769590337912833?tracking=verylongtrackingparametervaluethatkeepsgoingandonandon',
  },
  {
    date: '2027-02-02',
    title: 'X',
    linkedInUrl: 'https://www.linkedin.com/company/naknow-eco',
  },
  {
    date: '2026-12-24',
    title: '🎉 Year-end community meetup — успех & 成功 celebration 🚀',
    linkedInUrl: 'https://www.linkedin.com/company/naknow-eco',
  },
  {
    date: '2026-06-01',
    title:
      'Working group sync — agenda and follow-up notes at https://www.linkedin.com/feed/update/urn:li:activity:7515769590337912833?tracking=verylongtrackingparametervalue',
    linkedInUrl: 'https://www.linkedin.com/company/naknow-eco',
  },
  {
    date: '2025-01-01',
    title: 'naKnow\'s first "open day" — with a very long trailing label for the linked-in post of the founding announcement of the association (part 1 of 2)',
    linkedInUrl: 'https://www.linkedin.com/company/naknow-eco',
  },
];

export const EVENTS_EMPTY: Event[] = [];

export const EVENTS_ONE: Event[] = [
  {
    date: '2027-01-10',
    title: 'Single event — pluralisation and layout check',
    linkedInUrl: 'https://www.linkedin.com/company/naknow-eco',
  },
];

export const EVENTS_MANY: Event[] = Array.from({ length: 50 }, (_, i) => ({
  date: new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10),
  title: `naKnow community call #${i + 1} — updates from the working groups and the open knowledge base`,
  linkedInUrl: 'https://www.linkedin.com/company/naknow-eco',
}));
