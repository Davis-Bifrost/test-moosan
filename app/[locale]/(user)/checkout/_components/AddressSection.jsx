'use client';
import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import { FaSpinner } from 'react-icons/fa';
import { IoLocationOutline } from 'react-icons/io5';
import { useDispatch } from 'react-redux';

import NewAddress from '../../account/address/_components/NewAddress';

import ManageAddressType from '@/app/_lib/enums/ManageAddressType';
import { useGetAddressQuery } from '@/app/_redux/services/accountApi';
import { openModal } from '@/app/_redux/slices/ManageAddressModalSlice';
/**
 * Renders the AddressSection component.
 * @return {JSX.Element} The rendered AddressSection component.
 */
export default function AddressSection({ onSelectAddress }) {
	const tMall = useTranslations('MallPage');
	const tAcc = useTranslations('AccountPage');

	// useState for managing the selected address and modal toggle
	const [selectedAddress, setSelectedAddress] = useState(null);
	const [showSwitchAddress, setShowSwitchAddress] = useState(false); // Toggle modal

	// API call to get the address data
	const { data: addressData, isLoading, isError } = useGetAddressQuery();

	// useEffect to set default address on first load
	useEffect(() => {
		if (addressData?.length > 0) {
			const defaultAddress = addressData.find((address) => address.isDefault);
			setSelectedAddress(defaultAddress || addressData[0]); // Fallback to the first if no default
			if (onSelectAddress) {
				onSelectAddress(selectedAddress);
			}
		}
	}, [addressData, selectedAddress, onSelectAddress]);

	// If still loading, show spinner
	// if (isLoading) return <Loading />;

	// If error occurs, show error message
	if (isError) return <ErrorState />;

	// If no address data, show form to add a new address
	// if (!selectedAddress) return <NewAddress />;

	// Function to change the selected address
	const handleChangeAddress = (address) => {
		setSelectedAddress(address);
		setShowSwitchAddress(false); // Close the modal after selecting an address

		if (onSelectAddress) {
			onSelectAddress(address);
		}
	};

	return (
		<>
			{isLoading ? (
				<>
					<Loading />
				</>
			) : (
				<>
					<div className="mt-4 rounded-lg bg-white p-4">
						{/* Header with Icon and Title */}
						<div className="flex items-center space-x-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-b from-[#417D7A] to-[#1A3C40]">
								<IoLocationOutline className="h-6 w-6 text-white" />
							</div>
							<h3 className="font-bold text-[#1A3C40]">
								{tMall('checkout.checkout_title_Delivery_Address')}
							</h3>
						</div>

						{!selectedAddress ? (
							<>
								<div className="m-4">
									<NewAddress />
								</div>
							</>
						) : (
							<>
								{/* Display the selected address */}
								<div className="mt-3 flex flex-col space-y-4 p-4 sm:flex-row sm:justify-between sm:space-x-4 sm:space-y-0">
									{/* Name and Phone */}
									<div className="flex flex-col">
										<p className="font-semibold text-[#1A3C40]">
											{selectedAddress.fullName}
										</p>
										<p className="font-semibold text-[#1A3C40]">
											(+{selectedAddress.idd}) {selectedAddress.phoneNumber}
										</p>
									</div>

									{/* Address lines (horizontal on both mobile and desktop) */}
									<div className="flex flex-row flex-wrap font-semibold text-[#1A3C40]">
										<p>{selectedAddress.addressLine1}, </p>
										{selectedAddress.addressLine2 && (
											<p className="ml-1">{selectedAddress.addressLine2}, </p>
										)}
										<p className="ml-1">{`${selectedAddress.postalCode}, ${selectedAddress.city}, ${selectedAddress.state}`}</p>
									</div>

									{/* Clickable label to open SwitchAddress */}
									<p
										className="cursor-pointer text-[#1A3C40] underline"
										onClick={() => setShowSwitchAddress(true)} // Toggle the modal
									>
										{tMall('checkout.checkout_label_Change')}
									</p>
								</div>
							</>
						)}

						{/* Conditionally render the SwitchAddress component */}
						{showSwitchAddress && (
							<SwitchAddress
								tAcc={tAcc}
								addressesData={addressData}
								setAddress={setShowSwitchAddress}
								changeAddress={handleChangeAddress}
							/>
						)}
					</div>
				</>
			)}
		</>
	);
}

// Loading spinner component
const Loading = () => (
	<div className="flex justify-center py-8">
		<FaSpinner className="animate-spin" size={20} />
	</div>
);

// Error message component
const ErrorState = () => (
	<div className="mt-3 text-center text-red-500">Failed to load addresses.</div>
);

// SwitchAddress component for selecting an address
const SwitchAddress = ({ tAcc, addressesData, setAddress, changeAddress }) => {
	const dispatch = useDispatch();
	const [selectedAddressId, setSelectedAddressId] = useState(null); // Track selected address

	useEffect(() => {
		const defaultAddress = addressesData.find((address) => address.isDefault);
		if (defaultAddress) {
			setSelectedAddressId(defaultAddress.addressId);
		}
	}, [addressesData]);
	// Handle selecting an address with the radio button
	const handleAddressSelect = (id) => {
		setSelectedAddressId(id);
	};

	// Handle Confirm Button
	const handleConfirm = () => {
		const selectedAddress = addressesData.find(
			(address) => address.addressId === selectedAddressId
		);
		if (selectedAddress) {
			changeAddress(selectedAddress);
		}
	};

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80">
			<div className="w-3/6 rounded-lg bg-white p-6">
				{/* Modal Header */}
				<div className="mb-4 flex items-center justify-between">
					<h2 className="text-lg font-bold text-[#1A3C40]">{tAcc('address.subtitle')}</h2>
					{/* <FaTimes className="cursor-pointer" onClick={() => setAddress(false)} /> */}
				</div>
				<div className="my-4 border" />

				{/* Address list with radio buttons */}
				<div className="mb-6 grid gap-4">
					{addressesData?.map((item) => (
						<label
							key={item.addressId}
							className="flex cursor-pointer items-start justify-between rounded-lg border p-4 hover:bg-gray-100"
							onClick={() => handleAddressSelect(item.addressId)}>
							{/* Radio button for selecting address */}
							<input
								type="radio"
								name="selectedAddress"
								className="mr-4 mt-1 h-5 w-5 appearance-none rounded-full border-gray-300 text-[#1A3C40] checked:border-transparent checked:bg-[#1A3C40] focus:ring-[#1A3C40]"
								checked={selectedAddressId === item.addressId}
								onChange={() => handleAddressSelect(item.addressId)}
							/>

							{/* Address Details */}
							<div className="flex-1">
								{/* Fullname and phone number with separator and edit button */}
								<div className="flex items-center justify-between">
									<div className="flex items-center">
										<p className="text-lg font-bold text-[#1A3C40]">
											{item.fullName}
										</p>
										<span className="mx-4 font-bold text-[#1A3C40]">|</span>{' '}
										{/* Separator */}
										<p className="text-lg text-[#1A3C40]">
											(+{item.idd}) {item.phoneNumber}
										</p>
									</div>

									{/* Edit Button */}
									<button
										className="ml-4 text-blue-500 underline"
										onClick={(e) => {
											e.stopPropagation();

											dispatch(
												openModal({
													type: ManageAddressType.EDIT_ADDRESS,
													data: item,
												})
											);
										}}>
										{tAcc('address.edit_button')}
									</button>
								</div>

								{/* Address below */}
								<p className="mt-1 text-base text-[#1A3C40]">
									{item.addressLine1}
									{item.addressLine2 ? `, ${item.addressLine2}` : ''},{' '}
									{item.postalCode}, {item.city}, {item.state}
								</p>

								{item?.isDefault && (
									<div className="relative w-fit rounded-xl border border-red-600 px-2 py-0.5 text-sm text-red-600">
										{tAcc('address.default_address_label')}
									</div>
								)}
							</div>
						</label>
					))}
				</div>

				{/* New Address Button */}
				<p className="cursor-pointer text-sm">
					<NewAddress />
				</p>

				{/* Cancel and Confirm buttons */}
				<div className="mt-6 flex justify-end gap-4">
					<button
						className="rounded-md bg-gray-300 px-4 py-2 text-[#1A3C40]"
						onClick={() => setAddress(false)}>
						{tAcc('address.manage_address.cancel_button')}
					</button>
					<button
						className={`rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-4 py-2 text-white ${
							selectedAddressId ? 'bg-blue-500' : 'bg-gray-300'
						}`}
						onClick={handleConfirm}
						disabled={!selectedAddressId} // Disable if no address is selected
					>
						{tAcc('address.manage_address.confirm_button')}
					</button>
				</div>
			</div>
		</div>
	);
};
