import { common, axiosHelper } from '@/app/_helpers/axiosHelper';

/**
 * Fetches payment processing data.
 * @param {object} root0 - The root parameter object.
 * @param {string} root0.transactionRef - The transaction reference.
 * @returns {Promise<object>} The response data.
 */
async function fetchPaymentProcessing({ transactionRef }) {
	try {
		const response = await axiosHelper(common).post(`/payment/processing`, {
			transactionRef,
		});

		return response.data;
	} catch (error) {
		throw error;
	}
}

export { fetchPaymentProcessing };
