/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
		'node_modules/preline/dist/*.js',
	],
	darkMode: 'class',
	theme: {
		extend: {
			screens: {
				// 'sm': '640px', -> Mobile
				// 'md': '768px', -> iPad
				// 'lg': '1024px', -> iPad Pro
				// 'xl': '1280px', -> Laptops
				// '2xl': '1536px', -> Large Laptops / Desktops
				'3xl': '1920px', // -> Full HD (FHD)
				'4xl': '2560px', // -> Quad HD (QHD)
				'5xl': '3840px', // -> 4K Ultra HD (UHD)
			},
			minHeight: {
				dashboardContent: 'calc(100dvh - 152px)',
			},
		},
	},
	plugins: [
		require('daisyui'),
		require('preline/plugin'),
		require('@tailwindcss/forms'),
		require('@tailwindcss/typography'),
	],
	daisyui: {
		themes: [],
	},
};
