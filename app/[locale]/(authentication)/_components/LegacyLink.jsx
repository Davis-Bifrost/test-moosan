import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * Represents a legacy link component.
 * @returns {JSX.Element} The rendered component.
 */
export default async function LegacyLink() {
	const t = await getTranslations('AuthenticationPage');

	return (
		<div className="text-sm">
			{t.rich('auth.legacy_link', {
				link_pp: (chunks) => (
					<Link href={'/privacy-policy'} className="font-medium text-[#1AAD19]">
						{chunks}
					</Link>
				),
				link_ts: (chunks) => (
					<Link href={'/terms-of-service'} className="font-medium text-[#1AAD19]">
						{chunks}
					</Link>
				),
			})}
		</div>
	);
}
