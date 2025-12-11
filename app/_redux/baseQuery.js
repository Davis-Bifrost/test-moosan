import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getSession, signOut } from 'next-auth/react';

import { clearNextAuthCookies } from '@/app/_helpers/nextAuthHelper';
import { clearTokenCache, ensureValidToken } from '@/app/_helpers/tokenHelper';
import { DEFAULT_PATH } from '@/app/_lib/constants/auth';

// Handle the request
const requestHandler = async (headers, contentType) => {
	// Get the session if exists
	const session = await getSession();
	let accessToken = session?.accessToken;
	accessToken = await ensureValidToken(accessToken);
	if (accessToken) {
		headers.set('Authorization', `Bearer ${accessToken}`);
	}

	// Set the Content-Type to header
	if (contentType) {
		headers.set('Content-Type', contentType);
	}

	return headers;
};

const customBaseQuery = (baseUrl, prepareHeaders) => {
	const baseQuery = fetchBaseQuery({
		baseUrl,
		prepareHeaders,
	});

	const response = async (args, api, extraOptions) => {
		const result = await baseQuery(args, api, extraOptions);
		if (result.error && result.error.status === 401) {
			// Clear token cache
			clearTokenCache();

			// Clear NextAuth cookies
			clearNextAuthCookies();

			// Optionally, sign out the user
			signOut({ callbackUrl: DEFAULT_PATH });
		}

		return result;
	};

	return response;
};

const baseQueryJson = customBaseQuery(
	process.env.NEXT_PUBLIC_API_BASE_URL,
	async (headers) => await requestHandler(headers, 'application/json')
);

const baseQueryFormData = customBaseQuery(
	process.env.NEXT_PUBLIC_API_FILE_URL,
	async (headers) => await requestHandler(headers, null) // 'multipart/form-data'
);

export { baseQueryJson, baseQueryFormData };
