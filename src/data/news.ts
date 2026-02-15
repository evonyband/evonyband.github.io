export type NewsItem = {
	id: string;
	title: string;
	date: string;
	summary: string;
	category: string;
	published?: boolean;
};

// Add new posts at the top.
// date format: YYYY-MM-DD
export const newsItems: NewsItem[] = [
	{
		id: '2026-02-17-site-renewal',
		title: 'Official Site リニューアル公開',
		date: '2026-02-17',
		summary:
			'evony のオフィシャルサイトを公開しました。News と Music を中心に情報を更新していきます。',
		category: 'Announcement',
		published: true,
	},
	{
		id: '2026-02-18-release',
		title: '1st EP「Hazed」をリリース',
		date: '2026-02-18',
		summary:
			'frther platonixから1st EP をリリースしました。¥nリンクから各サブスク視聴可能です！',
		category: 'Studio',
		published: true,
	}
];
