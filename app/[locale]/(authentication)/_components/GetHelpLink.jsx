import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * GetHelpLink component.
 * @returns {JSX.Element} The rendered component.
 */
export default async function GetHelpLink() {
	const t = await getTranslations('AuthenticationPage');

	return (
		<div>
			{t.rich('auth.get_help_link', {
				link: (chunks) => (
					<Link href={'/'} className="underline">
						{chunks}
					</Link>
				),
			})}
		</div>
	);
}
