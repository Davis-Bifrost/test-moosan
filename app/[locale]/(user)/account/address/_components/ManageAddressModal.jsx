'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';

import AddressLine1Input from './AddressLine1Input';
import AddressLine2Input from './AddressLine2Input';
import CityInput from './CityInput';
import CountryInput from './CountryInput';
import DefaultAddressCheckbox from './DefaultAddressCheckbox';
import FullNameInput from './FullNameInput';
import PhoneNumberInput from './PhoneNumberInput';
import PostalCodeInput from './PostalCodeInput';
import StateInput from './StateInput';

import { DangerAlert } from '@/app/_components/Alerts';
import { SubmitButton } from '@/app/_components/Buttons';
import ManageAddressType from '@/app/_lib/enums/ManageAddressType';
import { cn, getCountryDetails } from '@/app/_lib/utils';
import { ExceptionError } from '@/app/_lib/utils/exceptions';
import {
	fullName,
	phoneNumber,
	addressLine1,
	addressLine2,
	city,
	state,
	postalCode,
	isDefaultAddress,
	addressSchema,
} from '@/app/_lib/validation/addressSchema';
import {
	useCreateAddressMutation,
	useUpdateAddressMutation,
	useDeleteAddressMutation,
} from '@/app/_redux/services/accountApi';
import { closeModal, manageAddressModalSlice } from '@/app/_redux/slices/ManageAddressModalSlice';

/**
 * Manage address modal component.
 * This component is used to add or edit address.
 *
 * @param {Object} props Component props.
 * @param {string} props.t Translation function.
 * @return {JSX.Element} JSX code for address list component.
 */
export default function ManageAddressModal() {
	const t = useTranslations('AccountPage');
	const session = useSession();
	const userCca2 = session.data?.cca2;
	const country = getCountryDetails(userCca2);

	const titles = {
		[ManageAddressType.ADD_ADDRESS]: t('address.manage_address.new_address'),
		[ManageAddressType.EDIT_ADDRESS]: t('address.manage_address.edit_address'),
	};

	const dispatch = useDispatch();
	const {
		isOpen,
		type,
		data: address,
	} = useSelector((state) => state[manageAddressModalSlice.name]);

	const {
		register,
		formState: { errors },
		handleSubmit,
	} = useForm({
		resolver: yupResolver(addressSchema(t)),
		defaultValues: {
			[`${phoneNumber}`]: address?.phoneNumber,
			[`${fullName}`]: address?.fullName,
			[`${addressLine1}`]: address?.addressLine1,
			[`${addressLine2}`]: address?.addressLine2,
			[`${postalCode}`]: address?.postalCode,
			[`${city}`]: address?.city,
			[`${state}`]: address?.state,
			[`${isDefaultAddress}`]: address?.isDefault,
		},
	});

	const [createAddress] = useCreateAddressMutation();
	const [updateAddress] = useUpdateAddressMutation();
	const [deleteAddress] = useDeleteAddressMutation();
	const [isLoading, setIsLoading] = useState(false);
	const [errorMutation, setErrorMutation] = useState(null);
	const handleAddressForm = async (formData) => {
		setErrorMutation(null);

		const performAction =
			type === ManageAddressType.ADD_ADDRESS ? createAddress : updateAddress;
		const payload = {
			...formData,
			...(type === ManageAddressType.EDIT_ADDRESS && { addressId: address?.addressId }),
		};

		try {
			await performAction(payload).unwrap();
			dispatch(closeModal());
		} catch (err) {
			setErrorMutation(new ExceptionError(err));
		}
	};

	const handleDeleteAddress = async () => {
		setIsLoading(true);
		setErrorMutation(null);

		try {
			await deleteAddress({ addressId: address?.addressId }).unwrap();
			dispatch(closeModal());
		} catch (err) {
			setErrorMutation(new ExceptionError(err));
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<dialog id="manage-address-modal" className={cn('modal', { 'modal-open': isOpen })}>
			<div className="modal-box rounded-lg bg-white p-8">
				<h3 className="px-1 text-xl">{titles[type] || '-'}</h3>

				<div className="hide-scrollbar my-6 max-h-96 overflow-y-scroll px-1 py-3">
					<form className="space-y-3">
						<FullNameInput
							label={t('address.full_name.label')}
							register={register}
							errors={errors}
						/>
						<PhoneNumberInput
							label={t('address.phone_number.label')}
							register={register}
							errors={errors}
							defaultIdd={country?.idd}
						/>
						<AddressLine1Input
							label={t('address.address_line_1.label')}
							register={register}
							errors={errors}
						/>
						<AddressLine2Input
							label={t('address.address_line_2.label')}
							register={register}
							errors={errors}
						/>
						<div className="grid grid-cols-2 grid-rows-1 gap-5">
							<CityInput
								label={t('address.city.label')}
								register={register}
								errors={errors}
							/>
							<StateInput
								label={t('address.state.label')}
								register={register}
								errors={errors}
							/>
						</div>
						<PostalCodeInput
							label={t('address.postal_code.label')}
							register={register}
							errors={errors}
						/>
						<CountryInput
							label={t('address.country.label')}
							value={country.name.common}
						/>
						<DefaultAddressCheckbox
							label={t('address.default_address.label')}
							register={register}
						/>
					</form>
				</div>

				{errorMutation && <DangerAlert message={errorMutation?.message} />}

				<div className="mt-3 flex items-center justify-between">
					{type === ManageAddressType.EDIT_ADDRESS ? (
						<button
							onClick={handleDeleteAddress}
							className="text-sm text-red-500 hover:underline">
							Delete
						</button>
					) : (
						<div></div>
					)}

					<div className="flex items-center space-x-3">
						<button
							className="flex h-10 w-24 items-center justify-center space-x-2 rounded-lg bg-[#E0EAEA] px-7 py-2.5 text-[#1A3C40] disabled:opacity-50"
							onClick={() => dispatch(closeModal())}>
							{t('address.manage_address.cancel_button')}
						</button>

						<SubmitButton
							className="w-24"
							isLoading={isLoading}
							onClick={handleSubmit(handleAddressForm)}
							buttonText={t('address.manage_address.submit_button')}
						/>
					</div>
				</div>
			</div>
		</dialog>
	);
}
