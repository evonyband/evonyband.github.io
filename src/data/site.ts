export const siteProfile = {
	name: 'evony',
	established: '2019',
	location: 'CHIBA, JP',
	tagline: 'further platonix',
};

export const socialLinks = {
	youtube: 'https://www.youtube.com/@highjumpmaster8161',
	instagram: 'https://www.instagram.com/evony_band/',
	x: 'https://x.com/evony_band',
	apple: 'https://music.apple.com/jp/artist/evony/1750473805',
	spotify: 'https://open.spotify.com/intl-ja/artist/7BxH1Lh2MVjIrMFwSNaRbF'
};

export const utilityLinks = {
	contact: '/about',
	newsletter: '/news',
	privacy: '/about#site-policy',
	pressKit: '/about#press-kit',
};

export const ctaLinks = {
	story: '/news',
	tour: '/news',
	discography: '/music',
};

export const homeLinks = {
	release: {
		musicPage: '/music',
	},
	news: {
		list: '/news',
		itemAnchorPrefix: '/news#news-',
	},
} as const;

export const footerLinks = [
	{ href: socialLinks.x, label: 'X', icon: 'x' },
	{ href: socialLinks.instagram, label: 'Instagram', icon: 'instagram' },
	{ href: socialLinks.youtube, label: 'YouTube', icon: 'youtube' },
	{ href: socialLinks.apple, label: 'Apple Music', icon: 'apple' },
	{ href: socialLinks.spotify, label: 'Streaming', icon: 'spotify' },
] as const;
