import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin(
	// Specify a custom path here
	'./app/_i18n/request.js'
);

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: false,
	images: {
		domains: ['moosan-staging-media-s3.s3.ap-southeast-1.amazonaws.com'],
	},
	// output: 'standalone',
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'moosan-staging-media-s3.s3.ap-southeast-1.amazonaws.com',
				pathname: '**',
			},
			// 		{
			// 			protocol: 'https',
			// 			hostname: 'moosun.s3.us-east-1.amazonaws.com',
			// 			pathname: '**',
			// 		},
			// 		{
			// 			protocol: 'https',
			// 			hostname: 'd1c4hxytpvmbfl.cloudfront.net',
			// 			pathname: '**',
			// 		},
			// 		{
			// 			protocol: 'https',
			// 			hostname: 'upload.wikimedia.org',
			// 			pathname: '**',
			// 		},
			// 		{
			// 			protocol: 'https',
			// 			hostname: 'assets.architecturaldigest.in',
			// 			pathname: '**',
			// 		},
			// 		{
			// 			protocol: 'https',
			// 			hostname: 'picsum.photos',
			// 			pathname: '**',
			// 		},
		],
	},
};

export default withNextIntl(nextConfig);
