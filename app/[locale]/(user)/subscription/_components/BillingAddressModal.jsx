import { yupResolver } from '@hookform/resolvers/yup';
import { CircleX, LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { useForm } from 'react-hook-form';

import AddressLine1Input from '@/app/[locale]/(user)/account/address/_components/AddressLine1Input';
import AddressLine2Input from '@/app/[locale]/(user)/account/address/_components/AddressLine2Input';
import CityInput from '@/app/[locale]/(user)/account/address/_components/CityInput';
import FullNameInput from '@/app/[locale]/(user)/account/address/_components/FullNameInput';
import PostalCodeInput from '@/app/[locale]/(user)/account/address/_components/PostalCodeInput';
import StateInput from '@/app/[locale]/(user)/account/address/_components/StateInput';
import PhoneNumberInput from '@/app/[locale]/(user)/subscription/_components/PhoneNumberInput';
import { DangerAlert } from '@/app/_components/Alerts';
import { cn } from '@/app/_lib/utils';
import {
	fullName,
	cca2,
	phoneNumber,
	addressLine1,
	addressLine2,
	city,
	state,
	postalCode,
	billingAddressSchema,
} from '@/app/_lib/validation/addressSchema';
import { useUpdateBillingAddressMutation } from '@/app/_redux/services/subscriptionApi';

/**
 * Renders a modal for the billing address.
 * @param {object} props - The component props.
 * @param {boolean} props.isOpen - Whether the modal is open or not.
 * @param {Function} props.closeModal - The function to close the modal.
 * @param {object} props.address - The address object.
 * @returns {JSX.Element} The rendered component.
 */
export default function BillingAddressModal({ isOpen, closeModal, address }) {
	const t = useTranslations('SubscriptionPage');

	const {
		register,
		formState: { errors },
		handleSubmit,
		// getValues,
		control,
	} = useForm({
		resolver: yupResolver(billingAddressSchema(t)),
		defaultValues: {
			[`${cca2}`]: address?.cca2 || '',
			[`${phoneNumber}`]: address?.phoneNumber || '',
			[`${fullName}`]: address?.fullName || '',
			[`${addressLine1}`]: address?.addressLine1 || '',
			[`${addressLine2}`]: address?.addressLine2 || '',
			[`${postalCode}`]: address?.postalCode || '',
			[`${city}`]: address?.city || '',
			[`${state}`]: address?.state || '',
		},
	});

	const [isLoading, setIsLoading] = useState(false);
	const [errorMutation, setErrorMutation] = useState(null);
	const [updateBillingAddress] = useUpdateBillingAddressMutation();

	const handleBillingAddress = async (data) => {
		setIsLoading(true);
		setErrorMutation(null);

		try {
			await updateBillingAddress(data).unwrap();
			closeModal();
		} catch (error) {
			setErrorMutation(new ExceptionError(error));
		} finally {
			setIsLoading(false);
		}
	};

	const renderFormInputs = () => (
		<div className="space-y-3">
			<PhoneNumberInput
				label={t('billing_information.phone_number.label')}
				register={register}
				control={control}
				errors={errors}
				defaultIdd={address?.idd}
			/>
			<FullNameInput
				label={t('billing_information.full_name.label')}
				register={register}
				errors={errors}
			/>
			<AddressLine1Input
				label={t('billing_information.address_line_1.label')}
				register={register}
				errors={errors}
			/>
			<AddressLine2Input
				label={t('billing_information.address_line_2.label')}
				register={register}
				errors={errors}
			/>
			<PostalCodeInput
				label={t('billing_information.postal_code.label')}
				register={register}
				errors={errors}
			/>
			<CityInput
				label={t('billing_information.city.label')}
				register={register}
				errors={errors}
			/>
			<StateInput
				label={t('billing_information.state.label')}
				register={register}
				errors={errors}
			/>
		</div>
	);

	const renderModalContent = () => (
		<div className="relative px-10 py-8 pt-6">
			<h2 className="text-3xl font-semibold">{t('billing_information.title')}</h2>

			<form className="hide-scrollbar relative mt-10 h-96 overflow-y-scroll">
				{renderFormInputs()}

				<button
					className="mt-8 flex w-full justify-center rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-5 py-2.5 text-white shadow disabled:opacity-50"
					disabled={isLoading}
					onClick={handleSubmit(handleBillingAddress)}>
					{!isLoading ? (
						t('billing_information.save_button')
					) : (
						<LoaderCircle className="animate-spin" />
					)}
				</button>
			</form>

			{errorMutation && <DangerAlert className={'mt-8'} message={errorMutation?.message} />}
		</div>
	);

	return (
		<dialog id="subscribe-plan-modal" className={cn('modal !mt-0', { 'modal-open': isOpen })}>
			<div className="modal-box relative rounded-lg bg-white p-0">
				<div className="flex items-center justify-end">
					<button className="mr-3.5 mt-4" onClick={closeModal}>
						<CircleX />
					</button>
				</div>
				{renderModalContent()}
			</div>
		</dialog>
	);
}
