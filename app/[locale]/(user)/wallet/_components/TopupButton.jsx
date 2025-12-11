'use client';
import { Wallet } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * Renders a component for user wallet balance.
 * @return {JSX.Element} The rendered user wallet balance.
 */
export default function TopupButton() {
	const t = useTranslations('WalletPage');
	return (
		<div className="px-10 py-6">
			<div className="rounded-xl bg-[#E0EAEA]">
				<Link href={'wallet/top-up'}>
					<div className="flex flex-col items-center space-y-3 px-4 py-3 text-sm font-semibold">
						<Wallet size={25} className="text-green-800" />
						<span className="text-[#1A3C40]">{t('topup.title')}</span>
					</div>
				</Link>
			</div>
		</div>
	);
}
