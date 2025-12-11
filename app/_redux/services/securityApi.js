import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const securityApi = createApi({
	reducerPath: 'securityApi',
	baseQuery: baseQueryJson,
	tagTypes: ['PIN'],
	endpoints: (builder) => ({
		getPinStatus: builder.query({
			query: () => '/security/get-pin-status',
			transformResponse: (response) => response.data,
			providesTags: ['PIN'],
		}),
		setupPin: builder.mutation({
			query: (data) => ({
				url: '/security/setup-pin',
				method: 'POST',
				body: data,
			}),
			transformResponse: (response) => response.data,
			invalidatesTags: ['PIN'],
		}),
		verifyPin: builder.mutation({
			query: (data) => ({
				url: '/security/verify-pin',
				method: 'POST',
				body: data,
			}),
			transformResponse: (response) => response.data,
		}),
		changePin: builder.mutation({
			query: (data) => ({
				url: '/security/change-pin',
				method: 'POST',
				body: data,
			}),
			transformResponse: (response) => response.data,
			invalidatesTags: ['PIN'],
		}),
	}),
});

export const {
	useGetPinStatusQuery,
	useSetupPinMutation,
	useVerifyPinMutation,
	useChangePinMutation,
} = securityApi;
