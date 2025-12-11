import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * Renders a signup account link.
 * @returns {JSX.Element} The rendered component.
 */
export default async function SignupAccountLink() {
	const t = await getTranslations('AuthenticationPage');

	return (
		<div>
			{t.rich('login.signup_link', {
				link: (chunks) => (
					<Link href={`/signup`} className="underline">
						{chunks}
					</Link>
				),
			})}
		</div>
	);
}
