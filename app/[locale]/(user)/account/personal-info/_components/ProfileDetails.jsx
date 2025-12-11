'use client';
import { useTranslations } from 'next-intl';
import React from 'react';

import EmailAddressInput from './EmailAddressInput';
import FullnameInput from './FullnameInput';
import GeneralInput from './GeneralInput';
import NicknameInput from './NicknameInput';

import { DangerAlert } from '@/app/_components/Alerts';
import { getCountryDetails, maskNumber } from '@/app/_lib/utils';
import { useGetProfileQuery } from '@/app/_redux/services/accountApi';

/**
 * ProfileDetails component.
 * @returns {JSX.Element} The rendered component.
 */
export default function ProfileDetails() {
	const { data, error, isLoading } = useGetProfileQuery();

	if (isLoading) return <Loading />;
	if (error) return <DangerAlert message={error?.message} />;

	return (
		<div className="relative">
			<UserInformation data={data} />
			<hr />
			<FullnameInput defaultFullname={data?.fullName} />
			<hr />
			<NicknameInput defaultNickname={data?.nickname} />
			<hr />
			<EmailAddressInput defaultEmailAddress={data?.email} />
			<hr />
			<GeneralInput defaultGender={data?.gender} defaultDateOfBirth={data?.dateOfBirth} />
			<hr />
		</div>
	);
}

const UserInformation = ({ data }) => {
	const t = useTranslations('AccountPage');
	const country = getCountryDetails(data?.cca2);

	return (
		<div className="relative space-y-5 py-5">
			<div className="relative">
				<label className="block">{t('personal_info.username.label')}</label>
				<div className="text-sm text-[#1A3C40]">{data?.username}</div>
			</div>
			<div className="relative">
				<label className="block">{t('personal_info.phone_number.label')}</label>
				<div className="text-sm text-[#1A3C40]">{maskNumber(data?.phoneNumber)}</div>
			</div>
			<div className="relative">
				<label className="block">{t('personal_info.country.label')}</label>
				<div className="text-sm text-[#1A3C40]">{country.name.common}</div>
			</div>
		</div>
	);
};

const Loading = () => {
	return (
		<div className="relative animate-pulse">
			{Array.from({ length: 5 }).map((_, index) => {
				return (
					<div key={index}>
						<div className="relative py-5">
							<div className="flex items-center justify-between">
								<div className="h-5 w-20 rounded-md bg-[#E0EAEA]" />
								<div className="h-4 w-10 rounded-md bg-[#E0EAEA]" />
							</div>

							<div className="mt-2 h-4 w-40 rounded-md bg-[#E0EAEA]" />
						</div>
						<hr />
					</div>
				);
			})}
		</div>
	);
};
