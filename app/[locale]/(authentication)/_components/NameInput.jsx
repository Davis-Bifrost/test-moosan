import { useTranslations } from 'next-intl';
import React from 'react';

import { name } from '@/app/_lib/validation/authSchema';

/**
 * NameInput component.
 *
 * @param {Object} props - The component props.
 * @param {Function} props.register - The register function.
 * @param {Object} props.errors - The errors object.
 * @return {JSX.Element} The rendered component.
 */
export default function NameInput({ register, errors }) {
	const t = useTranslations('AuthenticationPage');

	return (
		<div>
			<label className="mb-2 block text-sm text-gray-500">{t('name.label')}</label>
			<input
				type="text"
				className="block w-full rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
				placeholder={t('name.placeholder')}
				{...register(name)}
			/>

			<div className="form-input-error space-y-1">
				<div>{errors[name]?.message}</div>
			</div>
		</div>
	);
}
