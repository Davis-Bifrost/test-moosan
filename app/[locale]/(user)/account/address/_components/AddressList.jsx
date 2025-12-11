'use client';
import { useTranslations } from 'next-intl';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

// import { DangerAlert } from '@/app/components/Alerts';
import ManageAddressModal from '@/app/[locale]/(user)/account/address/_components/ManageAddressModal';
import ManageAddressType from '@/app/_lib/enums/ManageAddressType';
import { useGetAddressQuery } from '@/app/_redux/services/accountApi';
import { openModal, manageAddressModalSlice } from '@/app/_redux/slices/ManageAddressModalSlice';

/**
 * Address List component.
 * This component allows a user to manage their address list.
 *
 * @param {Object} props Component props.
 * @return {JSX.Element} JSX code for address list component.
 */
export default function AddressList() {
	const t = useTranslations('AccountPage');

	const dispatch = useDispatch();
	const { isOpen } = useSelector((state) => state[manageAddressModalSlice.name]);
	const handleEditAddress = (item) =>
		dispatch(openModal({ type: ManageAddressType.EDIT_ADDRESS, data: item }));

	const { data, isLoading } = useGetAddressQuery();

	if (isLoading) return <Loading />;
	// if (error) return <DangerAlert message={error?.message} />;

	return (
		<>
			{data?.length === 0 && (
				<div className="my-20 text-center">{t('address.response.ADDRESS_NOT_FOUND')}</div>
			)}

			{!!data && data?.length > 0 && (
				<div className="grid grid-flow-row grid-cols-1 gap-5">
					{data.map((item, index) => {
						return (
							<AddressItem
								key={index}
								editButtonText={t('address.edit_button')}
								defaultAddressLabel={t('address.default_address_label')}
								item={item}
								handleEditAddress={handleEditAddress}
							/>
						);
					})}
				</div>
			)}

			{isOpen && <ManageAddressModal />}
		</>
	);
}

const Loading = () => {
	return (
		<div className="grid animate-pulse grid-flow-row grid-cols-1 gap-5">
			{Array.from({ length: 3 }).map((_, index) => {
				return (
					<div key={index} className="relative border-b border-b-gray-200 py-5">
						<div className="relative">
							<div className="mb-2 flex items-center justify-between">
								<div className="h-4 w-40 rounded-md bg-[#E0EAEA]" />
								<div className="h-4 w-10 rounded-md bg-[#E0EAEA]" />
							</div>

							<div className="relative space-y-1 text-sm text-gray-600">
								<div className="h-4 w-60 rounded-md bg-[#E0EAEA]" />
								<div className="h-4 w-60 rounded-md bg-[#E0EAEA]" />
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
};

const AddressItem = ({ editButtonText, defaultAddressLabel, item, handleEditAddress }) => {
	return (
		<div className="relative border-b border-b-gray-200 py-5">
			<div className="relative space-y-2">
				<div className="flex items-center justify-between">
					<div className="flex items-center">
						<h2 className="font-semibold">{item?.fullName}</h2>
						<div className="mx-2 h-5 border-l border-l-gray-300" />
						<span className="text-sm text-gray-600">
							(+{item?.idd || '-'}) {item?.phoneNumber}
						</span>
					</div>

					<button
						className="font-semibold underline"
						onClick={() => handleEditAddress(item)}>
						<span>{editButtonText}</span>
					</button>
				</div>

				<div className="relative text-sm text-gray-600">
					<div>
						{item?.addressLine1}, {item?.addressLine2}
					</div>
					<div>
						{item?.city}, {item?.state}, {item?.postalCode}
					</div>
					<div>{item?.country}</div>
				</div>

				{item?.isDefault && (
					<div className="relative w-fit border border-[#1A3C40] px-2 py-0.5 text-sm text-[#1A3C40]">
						{defaultAddressLabel}
					</div>
				)}
			</div>
		</div>
	);
};
