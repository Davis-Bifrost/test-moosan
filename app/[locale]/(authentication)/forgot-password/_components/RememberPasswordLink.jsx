import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * This is a function that represents the Remembered Password Link.
 * @returns {JSX.Element} The rendered component.
 */
export default async function RememberedPasswordLink() {
	const t = getTranslations('AuthenticationPage');

	return (
		<div>
			{t.rich('forgot_password.just_remembered_link', {
				link: (chunks) => (
					<Link href={`/login`} className="text-sm text-gray-600">
						{chunks}
					</Link>
				),
			})}
		</div>
	);
}
