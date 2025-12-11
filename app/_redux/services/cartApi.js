import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const cartApi = createApi({
	reducerPath: 'cartApi',
	baseQuery: baseQueryJson,
	tagTypes: ['cart'],
	endpoints: (builder) => ({
		getCart: builder.query({
			// Update the query to accept `limit` and `offset` parameters
			query: ({ limit, offset, locale } = {}) =>
				`/cart/readCart?limit=${limit}&offset=${offset}&locale=${locale}`,
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['cart'],
		}),

		getCartTotals: builder.query({
			query: (options = {}) => {
				const {
					applyPoints = false,
					includeTax = false,
					includeShipping = false,
					locale,
				} = options;

				// Build the query string based on provided options
				const queryParams = new URLSearchParams();
				if (applyPoints) queryParams.append('applyPoints', applyPoints);
				if (includeTax) queryParams.append('includeTax', includeTax);
				if (includeShipping) queryParams.append('includeShipping', includeShipping);
				queryParams.append('locale', locale);
				const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';

				return `/cart/totals${queryString}`;
			},
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['cart'],
		}),
		addCartItem: builder.mutation({
			query: ({ cartItem, locale }) => ({
				url: `/cart/addCart?locale=${locale}`,
				method: 'POST',
				body: {
					cartItem: {
						productId: cartItem.productId,
						productVariantId: cartItem.productVariantId || null,
						quantity: cartItem.quantity,
					},
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['cart'],
		}),

		deleteCartItem: builder.mutation({
			query: (cartItemIds) => ({
				url: `/cart/deleteCartItem`,
				method: 'DELETE',
				body: {
					cartItemIds, // Send the cart item ID to delete
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['cart'],
		}),
		updateCartItem: builder.mutation({
			query: (data) => ({
				url: `/cart/updateCartItem`,
				method: 'PATCH',
				body: {
					cartItemId: data.cartItemId,
					quantity: data.quantity,
					isSelected: data.isSelected, // Add this line
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['cart'],
		}),
		selectAllCartItems: builder.mutation({
			query: (data) => ({
				url: `/cart/selectAllCartItems`,
				method: 'PATCH',
				body: {
					isSelected: data.isSelected, // The desired selection state (true/false)
				},
			}),
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			invalidatesTags: ['cart'],
		}),
		getCheckoutCartItems: builder.query({
			query: ({ locale }) => `/cart/checkoutCartItems?locale=${locale}`, // Removed limit and offset
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['cart'],
		}),
		getShippingOptions: builder.query({
			query: ({ locale }) => `/shippingOption/getAllShippingOptions?locale=${locale}`,
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['cart'],
		}),
	}),
});

export const {
	useGetCartQuery,
	useGetCartTotalsQuery,
	useLazyGetCartTotalsQuery,
	useAddCartItemMutation,
	useLazyGetCartQuery,
	useDeleteCartItemMutation,
	useUpdateCartItemMutation,
	useSelectAllCartItemsMutation,
	useGetCheckoutCartItemsQuery,
	useGetShippingOptionsQuery,
} = cartApi;
