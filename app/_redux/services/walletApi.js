import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const walletApi = createApi({
	reducerPath: 'walletApi',
	baseQuery: baseQueryJson,
	tagTypes: ['Wallet'],
	endpoints: (builder) => ({
		getUserWalletBalance: builder.query({
			query: () => '/wallet/get-wallet-balance',
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['Wallet'],
		}),
		getTopupWalletPackage: builder.query({
			query: () => '/wallet/get-top-up-wallet-details',
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
		getUserWalletTransaction: builder.query({
			query: (data) =>
				`/wallet/get-wallet-transactions?skip=${data?.skip}&take=${data?.take}`,
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['Wallet'],
		}),
		topUpWallet: builder.mutation({
			query: (data) => ({
				url: '/wallet/top-up-wallet',
				method: 'POST',
				body: {
					topupWalletId: data?.topupWalletId,
					topupPackageId: data?.topupPackageId,
					paymentMethodId: data?.paymentMethodId,
					transactionAmount: data?.amount,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['Wallet'],
		}),
	}),
});

export const {
	useGetTopupWalletPackageQuery,
	useGetUserWalletBalanceQuery,
	useGetUserWalletTransactionQuery,
	useTopUpWalletMutation,
} = walletApi;
