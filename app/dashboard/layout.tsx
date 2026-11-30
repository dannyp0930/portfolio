import type { Metadata, Viewport } from 'next';
import DashboardShell from './DashboardShell';

export const metadata: Metadata = {
	title: 'SH Dashboard',
	description: 'SH 포트폴리오 관리자 대시보드',
	manifest: '/dashboard.webmanifest',
	icons: {
		icon: '/icon.svg',
		apple: '/icons/bamboo-180.png',
	},
};

export const viewport: Viewport = {
	themeColor: '#ffffff',
};

export default function DashboardLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<div className="min-h-svh bg-muted">
			<DashboardShell>{children}</DashboardShell>
		</div>
	);
}
