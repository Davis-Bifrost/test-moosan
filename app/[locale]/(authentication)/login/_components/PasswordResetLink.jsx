import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * This function generates a password reset link.
 * @returns {JSX.Element} The rendered component.
 */
export default async function PasswordResetLink() {
	const t = await getTranslations('AuthenticationPage');

	return (
		<div className="mt-3 text-right">
			{t.rich('login.forgot_password_link', {
				link: (chunks) => (
					<Link href={`/forgot-password`} className="text-sm text-gray-600">
						{chunks}
					</Link>
				),
			})}
		</div>
	);
}
