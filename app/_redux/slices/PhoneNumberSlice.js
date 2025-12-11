import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	dialCode: '',
	phoneNumber: '',
};

export const phoneNumberSlice = createSlice({
	name: 'phoneNumber',
	initialState,
	reducers: {
		setPhoneNumber: (state, action) => {
			state.dialCode = action.payload.dialCode;
			state.phoneNumber = action.payload.phoneNumber;
		},
	},
});

export const { setPhoneNumber } = phoneNumberSlice.actions;
export default phoneNumberSlice.reducer;
