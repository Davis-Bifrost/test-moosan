import { createApi } from '@reduxjs/toolkit/query/react';

import { TAG_TYPES } from './tagType';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const paymentApi = createApi({
	reducerPath: 'paymentApi',
	baseQuery: baseQueryJson,
	tagTypes: [TAG_TYPES.PAYMENT_METHODS],
	endpoints: (builder) => ({
		getPaymentMethods: builder.query({
			query: (data) =>
				`/payment/get-payment-methods?locale=${data?.locale}&transactionType=${data?.transactionType}`,
			providesTags: [TAG_TYPES.PAYMENT_METHODS],
		}),
		initiatePayment: builder.mutation({
			query: (data) => ({
				url: '/payment/initiate-payment',
				method: 'POST',
				body: data,
			}),
		}),
		paymentWithMoosanPay: builder.mutation({
			query: (data) => ({
				url: '/payment/moosan-pay',
				method: 'POST',
				body: data,
			}),
		}),
		stripePayment: builder.mutation({
			query: (data) => ({
				url: '/payment/stripe/create-checkout-session',
				method: 'POST',
				body: data,
			}),
		}),
		validateTransaction: builder.query({
			query: (data) => ({
				url: `/payment/stripe/validate-transaction?transactionRef=${data.transactionRef}`,
			}),
		}),
	}),
});

export const {
	useGetPaymentMethodsQuery,
	useInitiatePaymentMutation,
	usePaymentWithMoosanPayMutation,
	useStripePaymentMutation,
	useValidateTransactionQuery,
} = paymentApi;
