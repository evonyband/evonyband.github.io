import { defineCollection, z } from 'astro:content';

const news = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		summary: z.string(),
		category: z.string().default('News'),
		published: z.boolean().default(true),
	}),
});

const releases = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		releaseDate: z.coerce.date(),
		format: z.enum(['single', 'ep', 'album', 'video']),
		summary: z.string(),
		cover: z.string(),
		catalog: z.string().optional(),
		streamingUrl: z.string().url().optional(),
		youtubeUrl: z.string().url().optional(),
	}),
});

export const collections = { news, releases };
