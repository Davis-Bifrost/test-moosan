import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryJson } from '@/app/_redux/baseQuery';

export const gameApi = createApi({
	reducerPath: 'gameApi',
	baseQuery: baseQueryJson,
	tagTypes: ['game'],
	endpoints: (builder) => ({
		generateGameCard: builder.mutation({
			query: (data) => ({
				url: '/game-card/generate-game-card',
				method: 'POST',
				body: data,
			}),
			invalidatesTags: ['game'],
		}),
		getUserGameCard: builder.query({
			query: () => `/game-card/get-user-game-card`,
			providesTags: ['game'],
		}),
	}),
});

export const { useGenerateGameCardMutation, useGetUserGameCardQuery } = gameApi;
