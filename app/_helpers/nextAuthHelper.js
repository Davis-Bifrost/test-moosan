import { deleteCookie } from 'cookies-next';
import { getServerSession } from 'next-auth';

import { authOptions } from '@/app/api/auth/[...nextauth]/route';

/**
 * Get the authentication session.
 * @param {...any} args - The arguments for the function.
 * @returns {Promise<any>} - The authentication session.
 */
export async function getAuthSession(...args) {
	return await getServerSession(...args, authOptions);
}

/**
 * Clear cookies based on context
 */
export const clearNextAuthCookies = async () => {
	try {
		// Clear NextAuth cookies
		deleteCookie('next-auth.session-token');
		deleteCookie('__Secure-next-auth.session-token');
		deleteCookie('next-auth.csrf-token');
		deleteCookie('__Host-next-auth.csrf-token');
	} catch (cookieError) {
		console.error('Error clearing cookies:', cookieError);
	}
};
