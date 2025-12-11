import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { withAuth } from 'next-auth/middleware';
import createMiddleware from 'next-intl/middleware';

import { locales, routing } from '@/app/_i18n/routing';
import {
	SIGN_IN_PATH,
	SIGN_OUT_PATH,
	PUBLIC_PATHS,
	REDIRECT_AUTHENTICATED_PATH,
	REDIRECT_UNAUTHENTICATED_PATH,
	RESTRICT_AUTHENTICATED_PATHS,
} from '@/app/_lib/constants/auth';

const intlMiddleware = createMiddleware(routing);

const authMiddleware = withAuth(
	function onSuccess(req) {
		return intlMiddleware(req);
	},
	{
		callbacks: {
			authorized: ({ token }) => token != null,
		},
		pages: {
			signIn: SIGN_IN_PATH,
			signOut: SIGN_OUT_PATH,
		},
		secret: process.env.NEXTAUTH_SECRET,
	}
);

/**
 * Middleware for authentication.
 * @param {object} req - The request object.
 * @returns {Promise} - The response promise.
 */
export default async function middleware(req) {
	// Get session for authentication checks
	const token = await getToken({
		req,
		secret: process.env.NEXTAUTH_SECRET,
	});

	// Define public pathname regex
	const publicPathnameRegex = RegExp(
		`^(/(${locales.join('|')}))?(${PUBLIC_PATHS.flatMap((p) =>
			p === '/' ? ['', '/'] : p
		).join('|')})/?$`,
		'i'
	);

	const isPublicPage = publicPathnameRegex.test(req.nextUrl.pathname);
	if (isPublicPage) {
		// Check is authenticated restricted pages
		const isAuthenticatedRestricted = RESTRICT_AUTHENTICATED_PATHS.some((path) =>
			req.nextUrl.pathname.includes(path)
		);
		if (token && isAuthenticatedRestricted) {
			// Redirect authenticated users trying to access restricted paths
			const url = req.nextUrl.clone();
			url.pathname = REDIRECT_AUTHENTICATED_PATH;
			return NextResponse.redirect(url);
		}

		return intlMiddleware(req);
	} else {
		if (!token) {
			// Redirect unauthenticated users trying to access protected paths
			const url = req.nextUrl.clone();
			url.pathname = REDIRECT_UNAUTHENTICATED_PATH;
			url.searchParams.set('returnUrl', req.nextUrl.pathname);
			return NextResponse.redirect(url);
		}

		return authMiddleware(req);
	}
}

export const config = {
	matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
