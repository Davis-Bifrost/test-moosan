import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const productApi = createApi({
	reducerPath: 'productApi',
	baseQuery: baseQueryJson,
	tagTypes: ['product'],
	endpoints: (builder) => ({
		getCategory: builder.query({
			query: (locale) => `/products/category/getAllProductCategory?locale=${locale}`,
			transformErrorResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['product'],
		}),

		getProductByCategoryId: builder.query({
			query: ({ categoryId, locale }) => {
				// If categoryId is provided, it appends it to the URL
				return `/products/getProductsByCategory?categoryId=${categoryId}&locale=${locale}`;
			},
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['product'],
		}),

		getProductByProductId: builder.query({
			query: ({ productId, locale }) => {
				return `/products/getProductById?productId=${productId}&locale=${locale}`;
			},
			transformResponse: (response) => response.data,
			transformErrorResponse: (response) => response.data,
			providesTags: ['product'],
		}),
		// getProduct: builder.query({
		// 	query: (data) => {
		// 		const { categoryId } = data || {};
		// 		const queryString = categoryId ? `?categoryId=${data?.categoryId}` : '';
		// 		console.log('queryString', queryString);
		// 		return `/products/getAllProduct${queryString}`;
		// 	},
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// }),

		// getCategory: builder.query({
		// 	query: () => '/products/categories/get-categories',
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// }),
		// getProduct: builder.query({
		// 	query: (data) => `/products/get-products-by-category/${data}`,
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// }),
		// getProductDetails: builder.query({
		// 	query: (data) => `/products/get-product-details/${data}`,
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// }),
		// addCartItem: builder.mutation({
		// 	query: (data) => ({
		// 		url: '/users/user-cart/add-item',
		// 		method: 'POST',
		// 		body: {
		// 			productItemId: data.itemId,
		// 			itemQuantity: data.quantity,
		// 		},
		// 	}),
		// 	transformResponse: (response) => response.data,
		// 	transformErrorResponse: (response) => response.data,
		// }),
	}),
});

export const {
	useGetCategoryQuery,
	useGetProductByCategoryIdQuery,
	useGetProductByProductIdQuery,
	// useGetProductDetailsQuery,
	// useAddCartItemMutation,
} = productApi;
