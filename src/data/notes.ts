import { getCollection } from 'astro:content';

const drafts = process.env.SHOW_DRAFTS === '1';

/** Every visible note, newest first. */
export async function visibleNotes() {
  const all = await getCollection('notes', ({ data }) => drafts || !data.draft);
  return all.sort((a, b) => +b.data.date - +a.data.date);
}

export const isoDay = (d: Date) => d.toISOString().slice(0, 10);
export const longDate = (d: Date) => d.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
export const readingTime = (body = '') => `${Math.max(1, Math.round(body.trim().split(/\s+/).length / 220))} min read`;
