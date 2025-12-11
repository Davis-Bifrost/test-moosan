import axios from 'axios';

import { common, axiosHelper } from '@/app/_helpers/axiosHelper';

/**
 * Fetches login data.
 * @param {object} options - The login options.
 * @param {string} options.dialCode - The dial code.
 * @param {string} options.phoneNumber - The phone number.
 * @param {string} options.password - The password.
 * @returns {Promise} - The login response.
 */
async function fetchLogin({ dialCode, phoneNumber, password }) {
	try {
		const response = await axiosHelper(common).post('/auth/login', {
			countryCode: dialCode,
			phone: phoneNumber,
			password: password,
		});

		return response.data;
	} catch (error) {
		throw error;
	}
}

/**
 * Fetches sign up data.
 * @param {object} options - The sign up options.
 * @param {string} options.dialCode - The dial code.
 * @param {string} options.phoneNumber - The phone number.
 * @param {string} options.verificationCode - The verification code.
 * @returns {Promise} - The sign up response.
 */
async function fetchSignUp({ dialCode, phoneNumber, verificationCode }) {
	try {
		const response = await axiosHelper(common).post('/auth/register-user', {
			countryCode: dialCode,
			phone: phoneNumber,
			verificationCode: verificationCode,
		});

		return response.data;
	} catch (error) {
		throw error;
	}
}

/**
 * Fetches a new refresh token.
 * @param {string} accessToken - The access token.
 * @returns {Promise} - The refresh token response.
 */
async function fetchRefreshToken(accessToken) {
	try {
		const response = await axios.post(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/refresh-token`,
			{},
			{
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${accessToken}`,
				},
				timeout: 10000,
			}
		);

		return response.data;
	} catch (error) {
		throw error;
	}
}

export { fetchLogin, fetchSignUp, fetchRefreshToken };
