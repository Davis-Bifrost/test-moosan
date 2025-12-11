import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	itemId: null,
	selectedPayment: null,
	isPaymentProcessing: false,
	transactionDetails: null,
};

export const paymentSlice = createSlice({
	name: 'payment',
	initialState,
	reducers: {
		setItemId: (state, action) => {
			state.itemId = action.payload;
		},
		selectPaymentMethod: (state, action) => {
			// Prevent selection if payment is processing
			if (!state.isPaymentProcessing) {
				state.selectedPayment = action.payload;
			}
		},
		startPaymentProcessing: (state) => {
			state.isPaymentProcessing = true;
		},
		stopPaymentProcessing: (state) => {
			state.isPaymentProcessing = false;
		},
		setTransactionDetails: (state, action) => {
			state.transactionDetails = action.payload;
		},
		resetPaymentState: (state) => {
			state.itemId = null;
			state.selectedPayment = null;
			state.isPaymentProcessing = false;
			state.transactionDetails = null;
		},
	},
});

export const {
	setItemId,
	selectPaymentMethod,
	startPaymentProcessing,
	stopPaymentProcessing,
	setTransactionDetails,
	resetPaymentState,
} = paymentSlice.actions;
export default paymentSlice.reducer;
