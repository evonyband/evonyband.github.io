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
		id: '2026-02-10-site-renewal',
		title: 'Official Site リニューアル公開',
		date: '2026-02-10',
		summary:
			'evony のオフィシャルサイトを公開しました。News と Music を中心に情報を更新していきます。',
		category: 'Announcement',
		published: true,
	},
	{
		id: '2026-01-28-studio-session',
		title: '新曲レコーディング完了',
		date: '2026-01-28',
		summary:
			'春リリース予定の新曲レコーディングが完了しました。近日ティザー映像を公開予定です。',
		category: 'Studio',
		published: true,
	},
	{
		id: '2025-12-20-year-end-thanks',
		title: '2025年の活動を振り返って',
		date: '2025-12-20',
		summary:
			'今年のサポートに感謝します。来年はさらにリリースと映像作品を増やしていきます。',
		category: 'Message',
		published: true,
	},
];
