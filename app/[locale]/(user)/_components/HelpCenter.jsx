import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * HelpCenter component.
 * @returns {JSX.Element} - HelpCenter component.
 */
export default function HelpCenter() {
	const t = useTranslations('DashboardPage');

	return (
		<div className="relative space-y-4 rounded-lg bg-[#E0EAEA] p-5 text-center">
			<h2 className="text-xl font-bold text-[#1A3C40]">
				{t('navigation_bar.help_center.title')}
			</h2>

			<h3 className="text-sm text-[#1A3C40]">
				<span>{t('navigation_bar.help_center.description')}</span>
			</h3>

			<Link href="/" className="block">
				<div className="w-full rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] py-2.5 text-sm text-white">
					{t('navigation_bar.help_center.link')}
				</div>
			</Link>
		</div>
	);
}
