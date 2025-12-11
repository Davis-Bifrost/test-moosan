'use client';
import { PlusIcon } from '@heroicons/react/24/solid';
import { useTranslations } from 'next-intl';
import React from 'react';
import { useDispatch } from 'react-redux';

import ManageAddressType from '@/app/_lib/enums/ManageAddressType';
import { openModal } from '@/app/_redux/slices/ManageAddressModalSlice';

/**
 * Renders a button to add a new address.
 * @return {JSX.Element} The rendered button component.
 */
export default function NewAddress() {
	const t = useTranslations('AccountPage');
	const dispatch = useDispatch();

	return (
		<button
			type="button"
			className="flex h-12 w-fit items-center justify-center space-x-2 rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-3 text-white"
			onClick={() => dispatch(openModal({ type: ManageAddressType.ADD_ADDRESS }))}>
			<PlusIcon className="h-5 w-5" />
			<span>{t('address.add_new_address_button')}</span>
		</button>
	);
}
