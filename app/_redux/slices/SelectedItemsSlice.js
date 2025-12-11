import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	selectedItems: [],
};

export const selectedItemsSlice = createSlice({
	name: 'selectedItems',
	initialState,
	reducers: {
		setSelectedItems: (state, action) => {
			state.selectedItems = action.payload;
		},
		resetSelectedItems: (state) => {
			state.selectedItems = [];
		},
	},
});

export const { setSelectedItems, resetSelectedItems } = selectedItemsSlice.actions;

export default selectedItemsSlice.reducer;
