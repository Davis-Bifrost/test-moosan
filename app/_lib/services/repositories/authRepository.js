import { ExceptionError } from '../../utils/exceptions';
import { fetchLogin, fetchRefreshToken, fetchSignUp } from '../dataSources/authDataSource';

/**
 * Performs a login operation.
 * @param {object} params - The login parameters.
 * @param {string} params.dialCode - The dial code.
 * @param {string} params.phoneNumber - The phone number.
 * @param {string} params.password - The password.
 * @returns {Promise} - The login result.
 * @throws {ExceptionError} - If an error occurs during the login process.
 */
async function getLogin({ dialCode, phoneNumber, password }) {
	try {
		const result = await fetchLogin({
			dialCode: dialCode,
			phoneNumber: phoneNumber,
			password: password,
		});

		return result.data;
	} catch (error) {
		throw new ExceptionError(error);
	}
}

/**
 * Performs a sign up operation.
 * @param {object} params - The sign up parameters.
 * @param {string} params.dialCode - The dial code.
 * @param {string} params.phoneNumber - The phone number.
 * @param {string} params.verificationCode - The verification code.
 * @returns {Promise} - The sign up result.
 * @throws {ExceptionError} - If an error occurs during the sign up process.
 */
async function getSignUp({ dialCode, phoneNumber, verificationCode }) {
	try {
		const result = await fetchSignUp({
			dialCode: dialCode,
			phoneNumber: phoneNumber,
			verificationCode: verificationCode,
		});

		return result.data;
	} catch (error) {
		throw new ExceptionError(error);
	}
}

/**
 * Performs a refresh token operation.
 * @param {string} accessToken - The access token.
 * @returns {Promise} - The refresh token result.
 * @throws {ExceptionError} - If an error occurs during the refresh token process.
 */
async function getRefreshToken(accessToken) {
	try {
		const result = await fetchRefreshToken(accessToken);

		return result.data;
	} catch {
		throw new ExceptionError('RefreshAccessTokenError');
	}
}

export { getLogin, getSignUp, getRefreshToken };
