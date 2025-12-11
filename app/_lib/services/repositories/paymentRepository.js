import { handleExceptionError } from '../../utils/exceptions';
import { fetchPaymentProcessing } from '../dataSources/paymentDataSource';

/**
 * Fetches payment processing information.
 * @param {object} root0 - The input object.
 * @param {string} root0.transactionRef - The transaction reference.
 * @returns {Promise<object>} The payment processing result.
 */
async function getPaymentProcessing({ transactionRef }) {
	try {
		const result = await fetchPaymentProcessing({ transactionRef });

		return result.data;
	} catch (error) {
		handleExceptionError(error);
	}
}

export { getPaymentProcessing };
