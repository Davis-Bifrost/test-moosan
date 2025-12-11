import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * Represents a login account link.
 * @returns {JSX.Element} The rendered component.
 */
export default async function LoginAccountLink() {
	const t = await getTranslations('AuthenticationPage');

	return (
		<div>
			{t.rich('signup.login_link', {
				link: (chunks) => (
					<Link href={`/login`} className="underline">
						{chunks}
					</Link>
				),
			})}
		</div>
	);
}
