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
import { changePinSchema, upsertPinSchema } from '@/app/_lib/validation/securitySchema';
import { useChangePinMutation, useVerifyPinMutation } from '@/app/_redux/services/securityApi';

/**
 * ChangePinModal component renders a modal for changing the PIN.
 * @return {JSX.Element} The rendered component.
 */
export default function ChangePinModal({ isOpen, closeModal }) {
	const [currentStep, setCurrentStep] = useState(1);

	const handleNextStep = () => setCurrentStep((prev) => prev + 1);

	const handleCloseModal = () => {
		setCurrentStep(1);
		closeModal();
	};

	return (
		<dialog id="change-pin-modal" className={cn('modal !mt-0', { 'modal-open': isOpen })}>
			<div className="modal-box relative rounded-lg bg-white px-10 pb-16 pt-10">
				{currentStep === 1 && (
					<VerifyCurrentPin onSuccess={handleNextStep} closeModal={handleCloseModal} />
				)}
				{currentStep === 2 && (
					<ChangeNewPin onSuccess={handleNextStep} closeModal={handleCloseModal} />
				)}
				{currentStep === 3 && <ChangeNewPinSuccess closeModal={handleCloseModal} />}
			</div>
		</dialog>
	);
}

const VerifyCurrentPin = ({ onSuccess, closeModal }) => {
	const t = useTranslations('AccountPage');
	const [resetTrigger, setResetTrigger] = useState(false);

	const {
		register,
		handleSubmit,
		setValue,
		formState: {
			// errors,
			isValid,
		},
		reset,
		watch,
		trigger,
	} = useForm({
		mode: 'onChange',
		resolver: yupResolver(changePinSchema(t)),
	});

	const currentPin = watch('currentPin');
	useEffect(() => {
		if (currentPin?.length <= PIN_LENGTH) {
			trigger('currentPin');
		}
	}, [currentPin, trigger]);

	// Call the verifyPin mutation
	const [verifyPin, { error: errorMutation, isLoading, reset: resetMutation }] =
		useVerifyPinMutation();
	const handleVerifyPin = async (data) => {
		try {
			const encryptedPin = encrypt(data?.currentPin);
			const payload = { pin: encryptedPin };

			const result = await verifyPin(payload).unwrap();
			if (result?.isValid) onSuccess();
		} catch (error) {
			console.error(error);
		}
	};

	const handleCloseModal = async () => {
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

			<h2 className="text-3xl font-bold">{t('login_security.pin.change_pin.title')}</h2>
			<h3 className="mb-10 text-gray-500">{t('login_security.pin.change_pin.subtitle')}</h3>

			<form>
				<div className="mb-20 space-y-3">
					<div className="space-y-1">
						<label className="text-sm">
							{t('login_security.pin.change_pin.label')}
						</label>
						<PinInput
							name={'currentPin'}
							register={register}
							// error={currentPin && errors.currentPin ? errors.currentPin : null}
							setValue={setValue}
							resetTrigger={resetTrigger}
						/>
						{/* {currentPin && errors.currentPin && (
							<span className="text-sm text-red-500">
								{errors.currentPin.message}
							</span>
						)} */}
					</div>

					{errorMutation ? (
						<div className="flex items-center text-red-500">
							<AlertCircle className="mr-2 h-4 w-4" />
							<span className="text-sm">
								<ServerResponseError
									message={errorMutation?.data?.message}
									leftAttempts={errorMutation?.data?.data?.leftAttempts}
									lockedUntil={errorMutation?.data?.data?.lockedUntil}
								/>
							</span>
						</div>
					) : null}
				</div>

				<SubmitButton
					isLoading={isLoading}
					isDisabled={!isValid}
					onClick={handleSubmit(handleVerifyPin)}
					buttonText={t('login_security.pin.submit_button')}
				/>
			</form>
		</div>
	);
};

const ChangeNewPin = ({ onSuccess, closeModal }) => {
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

	// Call the changePin mutation
	const [changePin, { error: errorMutation, isLoading, reset: resetMutation }] =
		useChangePinMutation();
	const handleChangePin = async (data) => {
		try {
			const encryptedPin = encrypt(data?.newPin);
			const payload = { pin: encryptedPin };

			const result = await changePin(payload).unwrap();
			if (result?.isPinUpdated) onSuccess();
		} catch (error) {
			console.error(error);
		}
	};

	const handleCloseModal = async () => {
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
					onClick={handleSubmit(handleChangePin)}
					buttonText={t('login_security.pin.submit_button')}
				/>
			</form>
		</div>
	);
};

const ChangeNewPinSuccess = ({ closeModal }) => {
	const t = useTranslations('AccountPage');

	return (
		<div className="relative flex items-center justify-center pb-5 pt-10">
			<div className="text-center">
				<CircleCheckBig size={64} className="mx-auto mb-5 text-green-400" />
				<div className="mb-10">{t('login_security.pin.setup_pin_success')}</div>

				<button className="underline" onClick={closeModal}>
					{t('login_security.pin.close_button')}
				</button>
			</div>
		</div>
	);
};
