import hazedCover from './music/evony_Hazed_RGB_FIX.jpg';
import jigowattCover from './music/Jigowatt_ジャケ写.jpeg';

export type ReleaseFormat = 'single' | 'ep' | 'album' | 'video';

export type ReleaseItem = {
	id: string;
	title: string;
	releaseDate: string;
	format: ReleaseFormat;
	summary: string;
	cover: string;
	catalog?: string;
	streamingUrl?: string;
	youtubeUrl?: string;
	published?: boolean;
};

export type ReleaseEntry = {
	id: string;
	data: {
		title: string;
		releaseDate: Date;
		format: ReleaseFormat;
		summary: string;
		cover: string;
		catalog?: string;
		streamingUrl?: string;
		youtubeUrl?: string;
		published: boolean;
	};
};

// Add new releases at the top.
// releaseDate format: YYYY-MM-DD
export const releaseItems: ReleaseItem[] = [
	{
		id: '2026-02-18-first-EP',
		title: 'Hazed',
		releaseDate: '2026-02-18',
		format: 'single',
		summary:
			'メンバー加入後初となる1st EP。furtther paltonixからのリリース。',
		cover: hazedCover.src,
		catalog: 'EVNY-0002',
		streamingUrl: 'https://www.youtube.com/results?search_query=evony+Hazed',
		youtubeUrl: 'https://www.youtube.com/results?search_query=evony+Hazed',
		published: true,
	},
	{
		id: '2024-06-20-first-single',
		title: 'Jigowatt',
		releaseDate: '2024-06-20',
		format: 'single',
		summary:
			'バンド改名後初のリリース作品。1st demoの未来をテーマとした作品となっています。',
		cover: jigowattCover.src,
		catalog: 'EVNY-0001',
		streamingUrl: 'https://friendship.lnk.to/Jigowatt',
		youtubeUrl: 'https://www.youtube.com/results?search_query=evony+Jigowatt',
		published: true,
	},
];

const toDate = (value: string) => {
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? new Date(0) : date;
};

export const releaseEntries: ReleaseEntry[] = releaseItems
	.filter((item) => item.published !== false)
	.map((item) => ({
		id: item.id,
		data: {
			title: item.title,
			releaseDate: toDate(item.releaseDate),
			format: item.format,
			summary: item.summary,
			cover: item.cover,
			catalog: item.catalog,
			streamingUrl: item.streamingUrl,
			youtubeUrl: item.youtubeUrl,
			published: item.published ?? true,
		},
	}))
	.sort((a, b) => b.data.releaseDate.getTime() - a.data.releaseDate.getTime());
