import { yupResolver } from '@hookform/resolvers/yup';
import { CircleChevronLeft, CircleCheckBig, AlertCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import PinInput from '@/app/[locale]/(user)/_components/Payment/PinInput';
import ServerResponseError from '@/app/[locale]/(user)/_components/ServerResponseError';
import { SubmitButton } from '@/app/_components/Buttons';
import { PIN_LENGTH } from '@/app/_lib/constants/common';
import { cn } from '@/app/_lib/utils';
import { encrypt } from '@/app/_lib/utils/keyManagement';
import { upsertPinSchema } from '@/app/_lib/validation/securitySchema';
import { useSetupPinMutation } from '@/app/_redux/services/securityApi';

/**
 * PinModal component renders a modal dialog for PIN input.
 *
 * @param {Object} props - The component props.
 * @param {boolean} props.isOpen - Determines if the modal is open.
 * @param {Function} props.closeModal - Function to close the modal.
 * @return {JSX.Element} The rendered component.
 */
export default function SetupPinModal({ isOpen, closeModal }) {
	const [currentStep, setCurrentStep] = useState(1);

	const handleNextStep = () => setCurrentStep((prev) => prev + 1);

	const handleCloseModal = () => {
		setCurrentStep(1);
		closeModal();
	};

	return (
		<dialog id="setup-pin-modal" className={cn('modal !mt-0', { 'modal-open': isOpen })}>
			<div className="modal-box relative rounded-lg bg-white px-10 pb-16 pt-10">
				{currentStep === 1 && (
					<SetupPin onSuccess={handleNextStep} closeModal={handleCloseModal} />
				)}
				{currentStep === 2 && <SetupPinSuccess closeModal={handleCloseModal} />}
			</div>
		</dialog>
	);
}

const SetupPin = ({ onSuccess, closeModal }) => {
	const t = useTranslations('AccountPage');
	const [resetTrigger, setResetTrigger] = useState(false);

	const {
		register,
		handleSubmit,
		setValue,
		formState: { errors, isValid },
		reset,
		watch,
		trigger,
	} = useForm({
		mode: 'onChange',
		resolver: yupResolver(upsertPinSchema(t)),
	});

	const newPin = watch('newPin');
	const confirmPin = watch('confirmPin');

	useEffect(() => {
		if (newPin?.length === PIN_LENGTH && confirmPin?.length === PIN_LENGTH) {
			trigger(['newPin', 'confirmPin']);
		}
	}, [newPin, confirmPin, trigger]);

	const [setupPin, { error: errorMutation, isLoading, reset: resetMutation }] =
		useSetupPinMutation();
	const handleUpsertPin = async (data) => {
		try {
			const encryptedPin = encrypt(data?.newPin);
			const payload = { pin: encryptedPin };

			const result = await setupPin(payload).unwrap();
			if (result?.isPinEnabled) onSuccess();
		} catch (error) {
			console.error(error);
		}
	};

	const handleCloseModal = () => {
		setResetTrigger((prev) => !prev);
		reset();
		resetMutation();
		closeModal();
	};

	return (
		<div className="relative">
			<div className="mb-16">
				<button onClick={() => handleCloseModal()}>
					<CircleChevronLeft size={28} />
				</button>
			</div>

			<h2 className="mb-10 text-3xl font-bold">{t('login_security.pin.new_pin.title')}</h2>

			<form>
				<div className="mb-20 space-y-3">
					<div className="space-y-1">
						<label className="text-sm">{t('login_security.pin.new_pin.label')}</label>
						<PinInput
							name={'newPin'}
							register={register}
							error={errors.newPin}
							setValue={setValue}
							resetTrigger={resetTrigger}
						/>
						{errors.newPin && (
							<span className="text-sm text-red-500">{errors.newPin.message}</span>
						)}
					</div>

					<div className="space-y-1">
						<label className="text-sm">
							{t('login_security.pin.confirm_pin.label')}
						</label>
						<PinInput
							name={'confirmPin'}
							register={register}
							error={errors.confirmPin}
							setValue={setValue}
							resetTrigger={resetTrigger}
						/>
						{errors.confirmPin && (
							<span className="text-sm text-red-500">
								{errors.confirmPin.message}
							</span>
						)}
					</div>

					{errorMutation ? (
						<div className="flex items-center text-red-500">
							<AlertCircle className="mr-2 h-4 w-4" />
							<span className="text-sm">
								<ServerResponseError message={errorMutation?.data?.message} />
							</span>
						</div>
					) : null}
				</div>

				<SubmitButton
					isLoading={isLoading}
					isDisabled={!isValid}
					onClick={handleSubmit(handleUpsertPin)}
					buttonText={t('login_security.pin.submit_button')}
				/>
			</form>
		</div>
	);
};

const SetupPinSuccess = ({ closeModal }) => {
	const t = useTranslations('AccountPage');

	return (
		<div className="relative flex items-center justify-center pb-5 pt-10">
			<div className="text-center">
				<CircleCheckBig size={64} className="mx-auto mb-5 text-green-400" />
				<div className="mb-10">{t('login_security.pin.setup_pin_success')}</div>

				<button className="underline" onClick={() => closeModal()}>
					{t('login_security.pin.close_button')}
				</button>
			</div>
		</div>
	);
};
