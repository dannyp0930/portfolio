import { getImageProps } from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faDownload } from '@fortawesome/free-solid-svg-icons';
import BannerDescription from './BannerDescription';

export default function Banner({ intro }: BannerProps) {
	const common = { alt: 'banner' };
	const {
		props: { src: desktop, srcSet: desktopSet },
	} = getImageProps({
		...common,
		width: 1920,
		height: 1080,
		quality: 70,
		src: intro.bannerImageUrl as string,
		unoptimized: intro.bannerImageUrl?.startsWith('/recovered/'),
	});
	const {
		props: { src: tablet, srcSet: tabletSet },
	} = getImageProps({
		...common,
		width: 800,
		height: 1280,
		quality: 70,
		src: intro.bannerImageUrlTablet as string,
		unoptimized: intro.bannerImageUrlTablet?.startsWith('/recovered/'),
	});
	const {
		props: { src: mobile, srcSet: mobileSet },
	} = getImageProps({
		...common,
		width: 720,
		height: 1280,
		quality: 70,
		src: intro.bannerImageUrlMobile as string,
		unoptimized: intro.bannerImageUrlMobile?.startsWith('/recovered/'),
	});

	return (
		<section
			id="banner"
			className="relative flex min-h-[100svh] w-full flex-col items-center justify-center gap-7 pb-24 pt-28 text-center"
		>
			{intro.bannerImageUrl && (
				<picture className="absolute top-0 left-0 z-10 w-full h-full opacity-40">
					<source
						media="(max-width: 768px)"
						srcSet={mobileSet ?? mobile}
					/>
					<source
						media="(max-width: 1279px)"
						srcSet={tabletSet ?? tablet}
					/>
					<img
						className="w-full h-full object-cover"
						src={desktop}
						srcSet={desktopSet}
						alt={common.alt}
					/>
				</picture>
			)}

			<div className="z-20 w-full max-w-3xl px-5">
				<h1 className="text-balance break-words text-3xl leading-tight sm:text-4xl">
					{intro.title}
				</h1>
				<BannerDescription description={intro.description as string} />
			</div>

			{/* 이력서 다운로드 버튼 */}
			{intro.resumeFileUrl && (
				<a
					href={intro.resumeFileUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="z-20 inline-flex items-center gap-2 rounded-full bg-portfolio-olive px-6 py-3 text-sm font-semibold tracking-wide text-theme shadow-lg
						transition hover:brightness-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-theme-sub"
				>
					<FontAwesomeIcon icon={faDownload} className="w-4 h-4" />
					Resume
				</a>
			)}

			{/* 스크롤 다운 인디케이터 */}
			<div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full bg-theme px-3 py-2 text-theme-sub">
				<span className="text-xs tracking-widest uppercase">
					Scroll
				</span>
				<FontAwesomeIcon
					icon={faChevronDown}
					className="w-4 h-4 motion-safe:animate-bounce"
				/>
			</div>
		</section>
	);
}
