'use client';
import { signOut } from 'next-auth/react';
import { useEffect } from 'react';

import { DEFAULT_PATH } from '@/app/_lib/constants/auth';

/**
 * LogOutPage component handles user sign out.
 * @returns {null} Returns null after sign out and redirection.
 */
export default function LogOutPage() {
	useEffect(() => {
		const handleLogOut = async () => {
			try {
				signOut({ callbackUrl: DEFAULT_PATH });
			} catch (error) {
				console.error('Sign out error:', error);
			}
		};

		handleLogOut();
	}, []);

	return null;
}
