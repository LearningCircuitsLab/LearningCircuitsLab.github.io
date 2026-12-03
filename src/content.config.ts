import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per person in src/content/people/
const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string().optional(), // file name in public/images/people/
    start: z.coerce.date(), // used to order people
    order: z.number().default(10), // lower = earlier on the page (PI first)
    alumni: z.boolean().default(false),
    email: z.string().optional(),
    github: z.string().optional(),
    scholar: z.string().optional(),
    orcid: z.string().optional(),
    bluesky: z.string().optional(),
    website: z.string().optional(),
    short: z.string().optional(), // one-line description for cards
  }),
});

// One Markdown file per research line in src/content/research/
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    question: z.string(), // the big question, shown on cards
    summary: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    order: z.number(),
    status: z.string().optional(), // small coral badge, e.g. "Funded" (leave out for none)
    past: z.boolean().default(false), // true = listed under "Past research"
    funding: z.string().optional(), // funding banner shown on the page (Markdown links allowed)
    fundingLogo: z.string().optional(), // logo for the banner, in public/images/brand/
    keywords: z.array(z.string()).default([]),
    people: z.array(z.string()).default([]),
    collaborators: z.array(z.string()).default([]),
  }),
});

const publications = defineCollection({
  loader: file('./src/data/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    journal: z.string(),
    year: z.number(),
    doi: z.string().optional(),
    url: z.string().optional(),
    preprint: z.string().optional(),
    code: z.string().optional(),
    image: z.string().optional(),
    summary: z.string().optional(),
    lab: z.boolean().default(false), // work done in the lab (vs. earlier work)
    featured: z.boolean().default(false),
    selected: z.boolean().default(false), // shown in 'Selected publications' (needs an image)
    member: z.string().optional(), // earlier work by a lab member (their people/ file name)
  }),
});

const news = defineCollection({
  loader: file('./src/data/news.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    link: z.string().optional(),
    tag: z.string().optional(), // e.g. Paper, People, Event, Talk
  }),
});

export const collections = { people, research, publications, news };
