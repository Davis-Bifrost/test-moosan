import { createApi } from '@reduxjs/toolkit/query/react';

import { TAG_TYPES } from './tagType';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const subscriptionApi = createApi({
	reducerPath: 'subscriptionApi',
	baseQuery: baseQueryJson,
	tagTypes: [
		TAG_TYPES.SUBSCRIPTION.PLANS,
		TAG_TYPES.SUBSCRIPTION.USER,
		TAG_TYPES.SUBSCRIPTION.BILLING,
		TAG_TYPES.SUBSCRIPTION.INVOICE,
	],
	endpoints: (builder) => ({
		getSubscriptionPlans: builder.query({
			query: (data) => `/subscription-plan/get-subscription-plans?locale=${data?.locale}`,
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: [TAG_TYPES.SUBSCRIPTION.PLANS],
		}),
		getUserSubscriptionPlan: builder.query({
			query: () => '/user-subscription/user-subscription-plan',
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: [TAG_TYPES.SUBSCRIPTION.USER],
		}),
		subscribePlan: builder.mutation({
			query: (data) => ({
				url: '/user-subscription/subscribe-plan',
				method: 'POST',
				body: {
					planId: data?.planId,
					paymentMethodId: data?.paymentMethodId,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: [TAG_TYPES.SUBSCRIPTION.USER],
		}),
		unsubscribePlan: builder.mutation({
			query: () => ({
				url: '/user-subscription/unsubscribe-plan',
				method: 'PUT',
				body: {},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: [TAG_TYPES.SUBSCRIPTION.USER],
		}),
		getInvoiceHistory: builder.query({
			query: (data) =>
				`/user-subscription/invoice-history?skip=${data?.skip}&take=${data?.take}`,
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: [TAG_TYPES.SUBSCRIPTION.INVOICE],
		}),
		getBillingAddress: builder.query({
			query: () => '/user-subscription/billing-address',
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: [TAG_TYPES.SUBSCRIPTION.BILLING],
		}),
		updateBillingAddress: builder.mutation({
			query: (data) => ({
				url: '/user-subscription/update-billing-address',
				method: 'PUT',
				body: {
					cca2: data?.cca2,
					phoneNumber: data?.phoneNumber,
					fullName: data?.fullName,
					addressLine1: data?.addressLine1,
					addressLine2: data?.addressLine2,
					postalCode: data?.postalCode,
					city: data?.city,
					state: data?.state,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: [TAG_TYPES.SUBSCRIPTION.BILLING],
		}),
	}),
});

export const {
	useGetSubscriptionPlansQuery,
	useGetUserSubscriptionPlanQuery,
	useSubscribePlanMutation,
	useUnsubscribePlanMutation,
	useGetInvoiceHistoryQuery,
	useGetBillingAddressQuery,
	useUpdateBillingAddressMutation,
} = subscriptionApi;
