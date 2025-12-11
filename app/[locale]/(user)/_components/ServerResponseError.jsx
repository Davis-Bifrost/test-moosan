import moment from 'moment';
import { useTranslations } from 'next-intl';

/**
 * Returns an error message based on the provided error code.
 * @param {object} props - The props object.
 * @param {string} props.message - The error code message.
 * @returns {string} The corresponding error message.
 */
export default function ServerResponseError({ message, ...props }) {
	const t = useTranslations('Error');

	switch (message) {
		// Security errors
		case 'WALLET_NOT_FOUND':
		case 'PIN_NOT_ENABLED':
		case 'PIN_ALREADY_ENABLED':
		case 'PIN_DECRYPTION_FAILED':
		case 'INVALID_PIN_LENGTH':
		case 'PIN_HASHING_FAILED':
		case 'PIN_SAME_AS_OLD':
		case 'WRONG_CURRENT_PASSWORD':
		case 'SAME_WITH_CURRENT_PASSWORD':
		// Payment errors
		case 'INVALID_PAYMENT_METHOD':
		case 'INVALID_TRANSACTION_TYPE':
		case 'INVALID_COUNTRY_ID':
		case 'FAILED_TO_CREATE_TRANSACTION':
		case 'INVALID_PLAN_ID':
		case 'USER_SUBSCRIBED_PLAN':
		case 'NO_PENDING_TRANSACTION':
			return t(`response.${message}`);
		// Custom errors
		case 'INVALID_PIN':
			return t('response.INVALID_PIN', { value: props.leftAttempts });
		case 'PIN_LOCKED':
			return t('response.PIN_LOCKED', {
				value: moment(props.lockedUntil).local().format('YYYY-MM-DD HH:mm:ss'),
			});
		default:
			return message;
	}
}
