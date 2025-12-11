import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const authApi = createApi({
	reducerPath: 'authApi',
	baseQuery: baseQueryJson,
	endpoints: (builder) => ({
		getVerificationCode: builder.mutation({
			query: (data) => ({
				url: '/auth/get-verification-code',
				method: 'POST',
				body: {
					countryCode: data.dialCode,
					phone: data.phoneNumber,
					name: data.name,
					password: data.password,
					referrer: data.referralCode,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
		getForgotPasswordOTP: builder.mutation({
			query: (data) => ({
				url: '/auth/forgot-password-request-otp',
				method: 'POST',
				body: {
					dialCode: data.dialCode,
					phone: data.phoneNumber,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
		verifyForgotPasswordOTP: builder.mutation({
			query: (data) => ({
				url: '/auth/forgot-password-verify-otp',
				method: 'POST',
				body: {
					dialCode: data.dialCode,
					phone: data.phoneNumber,
					verificationCode: data.verificationCode,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
		forgotPassword: builder.mutation({
			query: (data) => ({
				url: '/auth/forgot-password',
				method: 'POST',
				body: {
					dialCode: data.dialCode,
					phone: data.phoneNumber,
					password: data.password,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
	}),
});

export const {
	useGetVerificationCodeMutation,
	useGetForgotPasswordOTPMutation,
	useVerifyForgotPasswordOTPMutation,
	useForgotPasswordMutation,
} = authApi;
