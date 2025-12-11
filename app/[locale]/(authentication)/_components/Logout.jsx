'use client';
import { signOut } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

/**
 * Logout component.
 * @returns {JSX.Element} The rendered component.
 */
export default function Logout() {
	const t = useTranslations('AuthenticationPage');

	return <div onClick={() => signOut({ callbackUrl: `/` })}>{t('logout.title')}</div>;
}
