'use client';
import { useSession, signOut } from 'next-auth/react';
import React, { JSX, useEffect } from 'react';

import { DEFAULT_PATH } from '@/app/_lib/constants/auth';

/**
 * Client protected page component.
 * @param {object} root0 - The props object.
 * @param {React.ReactNode} root0.children - The child components.
 * @returns {JSX.Element} The rendered component.
 */
export default function ClientProtectedPage({ children }) {
	const { data: session, status } = useSession();

	useEffect(() => {
		if (status === 'unauthenticated') {
			signOut({ callbackUrl: DEFAULT_PATH });
		}
	}, [session, status]);

	return children;
}
