import { useTranslations } from 'next-intl';
import React from 'react';

import { referralCode } from '@/app/_lib/validation/authSchema';

/**
 * Component for rendering the referral code input field.
 *
 * @param {Object} props - The component props.
 * @param {Function} props.register - The register function from react-hook-form.
 * @param {Object} props.errors - The errors object from react-hook-form.
 * @return {JSX.Element} - The rendered component.
 */
export default function ReferralCodeInput({ register, errors }) {
	const t = useTranslations('AuthenticationPage');

	return (
		<div>
			<label className="mb-2 block text-sm text-gray-500">{t('referral_code.label')}</label>
			<input
				type="text"
				className="block w-full rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
				{...register(referralCode)}
			/>

			<div className="form-input-error space-y-1">
				<div>{errors[referralCode]?.message}</div>
			</div>
		</div>
	);
}
