import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const purchaseApi = createApi({
	reducerPath: 'purchaseApi',
	baseQuery: baseQueryJson,
	tagTypes: ['PurchaseList'],
	endpoints: (builder) => ({
		// getOrderList: builder.query({
		// 	query: (data) =>
		// 		`/order/get-user-orders?take=${data?.limit}&skip=${data?.offset}&listType=${data?.listType}`,
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// 	providesTags: ['PurchaseList'],
		// }),
		// getOrderCount: builder.query({
		// 	query: () => '/order/get-user-orders-count',
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// 	providesTags: ['PurchaseList'],
		// }),
		getOrderProblemReason: builder.query({
			query: () => '/order/problem-reason/get-types',
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
		getOrderRefundProblemSolution: builder.query({
			query: () => '/order/problem-solution/get-types',
			transformResponse: (response) => response.data[0],
			transformErrorResponse: (response) => response.data,
		}),
		getOrderReplacementProblemSolution: builder.query({
			query: () => '/order/problem-solution/get-types',
			transformResponse: (response) => response.data[1],
			transformErrorResponse: (response) => response.data,
		}),
		// getOrderDetails: builder.query({
		// 	query: (data) => `/order/get-order-details/${data?.orderId}`,
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// }),
		// updateOrderReceived: builder.mutation({
		// 	query: (data) => ({
		// 		url: `/order/update-order-consumer-side/${data?.orderId}`,
		// 		method: 'PUT',
		// 		body: {
		// 			addressId: data?.addressId,
		// 			isReceived: true,
		// 		},
		// 	}),
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// 	invalidatesTags: ['PurchaseList'],
		// }),
		// reportProblemOrder: builder.mutation({
		// 	query: (data) => ({
		// 		url: `/order/report-problem-in-order/${data?.orderId}`,
		// 		method: 'POST',
		// 		body: {
		// 			solutionId: data.solutionId,
		// 			reasonId: data.reasonId,
		// 			description: data.description,
		// 			reasonAttributeId: data.reasonAttributeId,
		// 			images: ['test'],
		// 			videos: ['test'],
		// 			refundOrderDetails: data?.refundOrderDetails,
		// 			replaceOrderDetails: data?.replaceOrderDetails,
		// 		},
		// 	}),
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// }),
		createOrder: builder.mutation({
			query: ({ data, locale }) => ({
				url: `/order/createOrder?locale=${locale}`,
				method: 'POST',
				body: data,
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['PurchaseList'],
		}),
		getOrder: builder.query({
			query: ({ limit, offset, locale, currentType } = {}) => ({
				url: '/order/getOrder',
				params: { limit, offset, locale, listType: currentType },
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['PurchaseList'],
		}),
		getOrderTypeCounts: builder.query({
			query: (locale) => `/order/orderTypeCount?locale=${locale}`,
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['PurchaseList'],
		}),
		getOrderDetails: builder.query({
			query: ({ data, locale }) =>
				`/order/getOrderId?orderId=${data?.orderId}&locale=${locale}`,
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['PurchaseList'],
		}),
		getReturnRefundDetails: builder.query({
			query: ({ data, issue }) => `/return-refund/detail/${data?.orderId}?issue=${issue}`,
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
		updateOrder: builder.mutation({
			query: (data) => ({
				url: '/order/updateOrder',
				method: 'PUT',
				body: data,
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['PurchaseList'],
		}),
		getStripeSession: builder.query({
			query: (sessionId) => ({
				url: `/payment/stripe/get-stripe-session`,
				params: { sessionId },
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['PurchaseList'],
		}),
		requestReturnRefund: builder.mutation({
			query: ({ data, issue }) => ({
				url: `/return-refund/request/${data?.orderId}?issue=${issue}`,
				method: 'POST',
				body: data,
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
	}),
});

export const {
	// useGetOrderListQuery,
	// useGetOrderCountQuery,
	useGetOrderDetailsQuery,
	useGetOrderProblemReasonQuery,
	useGetOrderRefundProblemSolutionQuery,
	useGetOrderReplacementProblemSolutionQuery,
	useGetReturnRefundDetailsQuery,
	// useUpdateOrderReceivedMutation,
	// useReportProblemOrderMutation,
	useCreateOrderMutation,
	useLazyGetOrderQuery,
	useGetOrderTypeCountsQuery,
	useUpdateOrderMutation,
	useLazyGetStripeSessionQuery,
	useRequestReturnRefundMutation,
} = purchaseApi;
