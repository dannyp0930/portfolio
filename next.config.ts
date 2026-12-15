import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			new URL('https://7zayt0gyboydjgok.public.blob.vercel-storage.com/recovered/intro/**'),
			{
				protocol: 'https',
				hostname: 'dannyp-portfolio.s3.ap-northeast-2.amazonaws.com',
				port: '',
				pathname: '/**',
			},
		],
	},
};

export default nextConfig;
