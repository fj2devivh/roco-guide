import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
	theme: {
		extend: {
			colors: {
				'magic-pink': '#FFB7C5',
				'magic-blue': '#7DC4FF',
				'magic-orange': '#FFB347',
				'magic-purple': '#C58AFF',
				'dark-bg': '#0F0A1A',
				'card-bg': 'rgba(255,255,255,0.1)',
			},
			backdropBlur: {
				glass: '12px',
			},
			fontFamily: {
				magic: ['"Comic Neue"', 'cursive'],
			},
			boxShadow: {
				'magic-pink': '0 18px 45px rgba(255, 183, 197, 0.22)',
			},
		},
	},
	plugins: [typography],
};
