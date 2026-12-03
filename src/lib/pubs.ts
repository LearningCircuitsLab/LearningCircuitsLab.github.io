import { getCollection } from 'astro:content';

// Newest first; within a year, lab papers, then featured, then peer-reviewed before preprints.
async function all() {
  const rank = (p: { lab: boolean; featured: boolean; journal: string }) =>
    (p.lab ? 0 : 4) + (p.featured ? 0 : 2) + (/biorxiv/i.test(p.journal) ? 1 : 0);
  return (await getCollection('publications'))
    .map((p) => p.data)
    .sort((a, b) => b.year - a.year || rank(a) - rank(b) || a.title.localeCompare(b.title));
}

// Papers from the lab and the PI.
export async function getPublications() {
  return (await all()).filter((p) => !p.member);
}

// Earlier work by lab members (entries with "member: <person id>").
export async function getMemberPublications(person?: string) {
  return (await all()).filter((p) => p.member && (!person || p.member === person));
}
