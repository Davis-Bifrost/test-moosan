import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import TransactionType from '@/app/_lib/enums/TransactionType';
import { paymentApi } from '@/app/_redux/services/paymentApi';
import { subscriptionApi } from '@/app/_redux/services/subscriptionApi';
import { TAG_TYPES } from '@/app/_redux/services/tagType';

export const handleAfterPayment = (dispatch, router, transactionType) => {
	// Reset the payment state
	dispatch(paymentApi.util.resetApiState());

	switch (transactionType) {
		case TransactionType.ORDER_PAYMENT:
			router.push('/purchase');
			break;
		case TransactionType.SUBSCRIPTION:
			// Invalidate the user and invoice tags
			dispatch(
				subscriptionApi.util.invalidateTags([
					TAG_TYPES.SUBSCRIPTION.USER,
					TAG_TYPES.SUBSCRIPTION.INVOICE,
				])
			);
			// Redirect to the subscription page
			router.push('/subscription');
			break;
		default:
			// Redirect to the dashboard page
			router.push('/dashboard');
			break;
	}
};

export const useAfterPayment = ({ transactionType }) => {
	const dispatch = useDispatch();
	const router = useRouter();

	useEffect(() => {
		handleAfterPayment(dispatch, router, transactionType);
	}, [dispatch, router, transactionType]);

	return null;
};
