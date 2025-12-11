'use client';
import { CircleAlert, Loader } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import ChangePinModal from './ChangPinModal';
import SetupPinModal from './SetupPinModal';

import useModal from '@/app/_lib/hooks/useModal';
import { useGetPinStatusQuery } from '@/app/_redux/services/securityApi';

/**
 * Component for changing the PIN.
 * @return {JSX.Element} The ManagePin component.
 */
export default function ManagePin() {
	const t = useTranslations('AccountPage');

	// Setup Pin Modal
	const {
		isOpen: isOpenSetupPin,
		openModal: openSetupPinModal,
		closeModal: closeSetupPinModal,
	} = useModal();

	// Change Pin Modal
	const {
		isOpen: isOpenChangePin,
		openModal: openChangePinModal,
		closeModal: closeChangePinModal,
	} = useModal();

	const { data, error, isLoading } = useGetPinStatusQuery();
	const isPinEnabled = data?.isPinEnabled;

	const PinStatusButton = () => {
		if (isLoading) return <Loader className="animate-spin" />;
		if (error) {
			return (
				<div className="flex items-center space-x-2 font-semibold text-red-500">
					<CircleAlert />
					<span>{t('response.error')}</span>
				</div>
			);
		}

		return (
			<button
				className="font-semibold underline"
				onClick={isPinEnabled ? openChangePinModal : openSetupPinModal}>
				<span className="text-[#417D7A]">
					{isPinEnabled
						? t('login_security.pin.update_button')
						: t('login_security.pin.setup_button')}
				</span>
			</button>
		);
	};

	return (
		<div className="relative">
			<div className="flex items-center justify-between">
				<label className="font-semibold">{t('login_security.pin.subtitle')}</label>
				<PinStatusButton />
			</div>

			<ChangePinModal isOpen={isOpenChangePin} closeModal={closeChangePinModal} />
			<SetupPinModal isOpen={isOpenSetupPin} closeModal={closeSetupPinModal} />
		</div>
	);
}
