'use client';
import React, { useState, useCallback } from 'react';
// import { FaSpinner } from 'react-icons/fa';
import { useSelector } from 'react-redux';

import AddressSection from './AddressSection';
import CheckoutCart from './CheckOutCart';

import ManageAddressModal from '@/app/[locale]/(user)/account/address/_components/ManageAddressModal';
import { manageAddressModalSlice } from '@/app/_redux/slices/ManageAddressModalSlice';
/**
 * Renders the content of the checkout page.
 * @returns {React.ReactElement} The rendered content of the checkout page.
 */
export default function CheckoutContent() {
	// State to store the selected address
	const [selectedAddress, setSelectedAddress] = useState(null);

	// Function to handle address selection from AddressSection
	const handleAddressSelect = useCallback((address) => {
		setSelectedAddress(address);
	}, []);
	return (
		<>
			{/* address */}
			<AddressSection onSelectAddress={handleAddressSelect} />
			<AddressModal />

			{/* CheckoutCartItem */}
			<CheckoutCart selectedAddress={selectedAddress} />
		</>
	);
}

const AddressModal = () => {
	const { isOpen } = useSelector((state) => state[manageAddressModalSlice.name]);

	return <div>{isOpen && <ManageAddressModal />}</div>;
};

//
