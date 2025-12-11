import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	previousUrl: '',
};

export const navigateSwitchRegionSlice = createSlice({
	name: 'navigateSwitchRegion',
	initialState,
	reducers: {
		setPreviousUrl: (state, action) => {
			state.previousUrl = action.payload;
		},
	},
});

export const { setPreviousUrl } = navigateSwitchRegionSlice.actions;
export default navigateSwitchRegionSlice.reducer;
