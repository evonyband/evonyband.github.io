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
		id: '2026-01-31-harbor-lines',
		title: 'Harbor Lines',
		releaseDate: '2026-01-31',
		format: 'single',
		summary:
			'夜の港町を描いた最新シングル。柔らかなシンセとギターで、静かな推進力を持った一曲。',
		cover: '/images/covers/harbor-lines.svg',
		catalog: 'EVNY-0002',
		youtubeUrl: 'https://www.youtube.com/results?search_query=evony+Harbor+Lines',
		published: true,
	},
	{
		id: '2025-11-14-first-light',
		title: 'First Light',
		releaseDate: '2025-11-14',
		format: 'single',
		summary:
			'evony 初期フェーズを象徴するシングル。繊細なピアノとビートが交差する代表曲。',
		cover: '/images/covers/first-light.svg',
		catalog: 'EVNY-0001',
		youtubeUrl: 'https://www.youtube.com/results?search_query=evony+First+Light',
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
