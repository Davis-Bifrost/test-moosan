import { redirect } from 'next/navigation';

import { DEFAULT_PATH } from '../constants/auth';

/**
 * Base exception class for common errors
 */
export class ExceptionError extends Error {
	constructor(error) {
		let errorMessage = 'SERVER_ERROR';

		if (error && typeof error === 'string' && error.trim() !== '') {
			errorMessage = error;
		} else if (error?.response?.data?.message) {
			errorMessage = error.response.data.message;
		} else if (error?.code) {
			errorMessage = error.code;
		} else if (error?.message) {
			errorMessage = error.message;
		}

		super(errorMessage);
		this.name = 'ExceptionError';
	}
}

/**
 * Global error handler
 * @param {Error} error - The error object to handle.
 */
export const handleExceptionError = (error) => {
	switch (error?.message) {
		case 'UNAUTHORIZED_ACCESS':
			redirect(`/api/auth/signout?callbackUrl=${DEFAULT_PATH}`);
			break;
	}

	throw new ExceptionError(error);
};
