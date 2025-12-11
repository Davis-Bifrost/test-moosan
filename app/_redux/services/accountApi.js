import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const accountApi = createApi({
	reducerPath: 'accountApi',
	baseQuery: baseQueryJson,
	tagTypes: ['UserProfileInfo', 'UserAddress', 'ProfilePicture'],
	endpoints: (builder) => ({
		getProfile: builder.query({
			query: () => '/users/profile',
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['UserProfileInfo'],
		}),
		updateNickname: builder.mutation({
			query: (data) => ({
				url: '/users/profile/update-nickname',
				method: 'PUT',
				body: {
					nickname: data.nickname,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['UserProfileInfo'],
		}),
		updateFullname: builder.mutation({
			query: (data) => ({
				url: '/users/profile/update-fullname',
				method: 'PUT',
				body: {
					fullname: data.fullname,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['UserProfileInfo'],
		}),
		updateEmailAddress: builder.mutation({
			query: (data) => ({
				url: '/users/profile/update-email',
				method: 'PUT',
				body: {
					email: data.emailAddress,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['UserProfileInfo'],
		}),
		updateProfile: builder.mutation({
			query: (data) => ({
				url: '/users/profile/update-profile',
				method: 'PUT',
				body: {
					gender: data?.gender,
					dateOfBirth: data?.dateOfBirth,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['UserProfileInfo'],
		}),
		resetPassword: builder.mutation({
			query: (data) => ({
				url: '/users/profile/reset-password',
				method: 'PUT',
				body: {
					currentPassword: data?.currentPassword,
					newPassword: data?.newPassword,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
		}),
		getAddress: builder.query({
			query: () => '/users/get-address',
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['UserAddress'],
		}),
		createAddress: builder.mutation({
			query: (data) => ({
				url: '/users/add-address',
				method: 'POST',
				body: {
					phoneNumber: data?.phoneNumber,
					fullName: data?.fullName,
					addressLine1: data?.addressLine1,
					addressLine2: data?.addressLine2,
					postalCode: data?.postalCode,
					city: data?.city,
					state: data?.state,
					isDefault: data?.isDefaultAddress,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['UserAddress'],
		}),
		updateAddress: builder.mutation({
			query: (data) => ({
				url: `/users/update-address/${data?.addressId}`,
				method: 'PUT',
				body: {
					phoneNumber: data?.phoneNumber,
					fullName: data?.fullName,
					addressLine1: data?.addressLine1,
					addressLine2: data?.addressLine2,
					postalCode: data?.postalCode,
					city: data?.city,
					state: data?.state,
					isDefault: data?.isDefaultAddress,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['UserAddress'],
		}),
		deleteAddress: builder.mutation({
			query: (data) => ({
				url: `/users/delete-address/${data?.addressId}`,
				method: 'DELETE',
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['UserAddress'],
		}),
		getProfilePicture: builder.query({
			query: () => '/users/profile/profile-pic',
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['ProfilePicture'],
		}),
		updateProfilePicture: builder.mutation({
			query: (data) => ({
				url: '/users/profile/update-profile-pic',
				method: 'POST',
				body: {
					profilePicUrl: data,
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['UserProfileInfo', 'ProfilePicture'],
		}),
	}),
});

export const {
	useGetProfileQuery,
	useGetProfilePictureQuery,
	useUpdateNicknameMutation,
	useUpdateFullnameMutation,
	useUpdateEmailAddressMutation,
	useUpdateProfileMutation,
	useUpdateProfilePictureMutation,
	useResetPasswordMutation,
	useGetAddressQuery,
	useCreateAddressMutation,
	useUpdateAddressMutation,
	useDeleteAddressMutation,
} = accountApi;
