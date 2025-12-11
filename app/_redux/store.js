'use client';

import { configureStore, combineReducers } from '@reduxjs/toolkit';

import { gameApi } from './services/gameApi';
import { selectedQuantitiesSlice } from './slices/SelectedQuantitiesSlice';

import { accountApi } from '@/app/_redux/services/accountApi';
import { authApi } from '@/app/_redux/services/authApi';
import { cartApi } from '@/app/_redux/services/cartApi';
import { fileApi } from '@/app/_redux/services/fileApi';
import { paymentApi } from '@/app/_redux/services/paymentApi';
import { productApi } from '@/app/_redux/services/productApi';
import { purchaseApi } from '@/app/_redux/services/purchaseApi';
import { securityApi } from '@/app/_redux/services/securityApi';
import { subscriptionApi } from '@/app/_redux/services/subscriptionApi';
import { walletApi } from '@/app/_redux/services/walletApi';
import { manageAddressModalSlice } from '@/app/_redux/slices/ManageAddressModalSlice';
import { navigateSwitchRegionSlice } from '@/app/_redux/slices/NavigateSwitchRegionSlice';
import { paymentSlice } from '@/app/_redux/slices/PaymentSlice';
import { personalInfoEditSlice } from '@/app/_redux/slices/PersonalInfoEditSlice';
import { phoneNumberSlice } from '@/app/_redux/slices/PhoneNumberSlice';
import { selectedItemsSlice } from '@/app/_redux/slices/SelectedItemsSlice';

export const rootReducer = combineReducers({
	// Redux Toolkit Slices
	[phoneNumberSlice.name]: phoneNumberSlice.reducer,
	[personalInfoEditSlice.name]: personalInfoEditSlice.reducer,
	[manageAddressModalSlice.name]: manageAddressModalSlice.reducer,
	[paymentSlice.name]: paymentSlice.reducer,
	[navigateSwitchRegionSlice.name]: navigateSwitchRegionSlice.reducer,
	[selectedItemsSlice.name]: selectedItemsSlice.reducer,
	[selectedQuantitiesSlice.name]: selectedQuantitiesSlice.reducer,

	// RTK Query Services
	[fileApi.reducerPath]: fileApi.reducer,
	[authApi.reducerPath]: authApi.reducer,
	[accountApi.reducerPath]: accountApi.reducer,
	[productApi.reducerPath]: productApi.reducer,
	[cartApi.reducerPath]: cartApi.reducer,
	[purchaseApi.reducerPath]: purchaseApi.reducer,
	[subscriptionApi.reducerPath]: subscriptionApi.reducer,
	[walletApi.reducerPath]: walletApi.reducer,
	[paymentApi.reducerPath]: paymentApi.reducer,
	[securityApi.reducerPath]: securityApi.reducer,
	[gameApi.reducerPath]: gameApi.reducer,
});

export const makeStore = () => {
	return configureStore({
		reducer: rootReducer,
		middleware: (getDefaultMiddleware) =>
			getDefaultMiddleware().concat([
				fileApi.middleware,
				authApi.middleware,
				accountApi.middleware,
				productApi.middleware,
				cartApi.middleware,
				purchaseApi.middleware,
				subscriptionApi.middleware,
				walletApi.middleware,
				paymentApi.middleware,
				securityApi.middleware,
				gameApi.middleware,
			]),
		devTools: process.env.NODE_ENV !== 'production',
	});
};
