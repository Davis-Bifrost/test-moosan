import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	selectedQuantities: [],
};

export const selectedQuantitiesSlice = createSlice({
	name: 'selectedQuantities',
	initialState,
	reducers: {
		setSelectedQuantities: (state, action) => {
			state.selectedQuantities = action.payload;
		},
		resetSelectedQuantities: (state) => {
			state.selectedQuantities = [];
		},
	},
});

export const { setSelectedQuantities, resetSelectedQuantities } = selectedQuantitiesSlice.actions;

export default selectedQuantitiesSlice.reducer;
