import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	editingOn: '',
};

export const personalInfoEditSlice = createSlice({
	name: 'personalInfoEdit',
	initialState,
	reducers: {
		setPersonalInfoEdit: (state, action) => {
			state.editingOn = action.payload;
		},
		clearPersonalInfoEdit: (state) => {
			state.editingOn = '';
		},
	},
});

export const { setPersonalInfoEdit, clearPersonalInfoEdit } = personalInfoEditSlice.actions;
export default personalInfoEditSlice.reducer;
