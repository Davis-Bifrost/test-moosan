import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryFormData } from '@/app/_redux/baseQuery';

export const fileApi = createApi({
	reducerPath: 'fileApi',
	baseQuery: baseQueryFormData,
	endpoints: (builder) => ({
		uploadFile: builder.mutation({
			query: (data) => ({
				url: '/files/upload-file',
				method: 'POST',
				body: data,
			}),
		}),
	}),
});

export const { useUploadFileMutation } = fileApi;
