import axios from 'axios';
import { signOut } from 'next-auth/react';

import { DEFAULT_PATH } from '../_lib/constants/auth';

import { clearNextAuthCookies, getAuthSession } from '@/app/_helpers/nextAuthHelper';
import { clearTokenCache, ensureValidToken } from '@/app/_helpers/tokenHelper';

const common = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}`,
	headers: { 'content-type': 'application/json' },
	timeout: 10000,
});

const file = axios.create({
	baseURL: `${process.env.NEXT_PUBLIC_API_FILE_URL}`,
	headers: {
		'content-type': 'multipart/form-data',
	},
});

const axiosHelper = (instance) => {
	instance.interceptors.request.use(
		async (config) => {
			const session = await getAuthSession();
			let accessToken = session?.accessToken;
			accessToken = await ensureValidToken(accessToken);
			if (accessToken) {
				config.headers.Authorization = `Bearer ${accessToken}`;
			}

			return config;
		},
		(error) => {
			return Promise.reject(error);
		}
	);

	instance.interceptors.response.use(
		async (response) => response,
		async (error) => {
			if (error.response && error.response.status === 401) {
				// Clear token cache
				clearTokenCache();

				// Client-side use only
				if (typeof window !== 'undefined') {
					// Clear NextAuth cookies
					clearNextAuthCookies();

					/// Optionally, sign out the user
					signOut({ callbackUrl: DEFAULT_PATH });
				}

				throw new Error('UNAUTHORIZED_ACCESS');
			}

			return Promise.reject(error);
		}
	);

	return instance;
};

export { common, file, axiosHelper };
