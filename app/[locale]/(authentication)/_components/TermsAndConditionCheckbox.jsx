import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';
import { termsAndConditions } from '@/app/_lib/validation/authSchema';

/**
 * Checkbox component for terms and conditions.
 * @param {object} props - The component props.
 * @param {Function} props.register - The register function.
 * @param {object} props.errors - The errors object.
 * @returns {JSX.Element} The rendered component.
 */
export default function TermsAndConditionCheckbox({ register, errors }) {
	const t = useTranslations('AuthenticationPage');

	return (
		<div className="relative">
			<div className="flex items-center">
				<input
					type="checkbox"
					className="mt-0.5 shrink-0 rounded border-gray-200 text-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
					id="hs-checked-checkbox"
					{...register(termsAndConditions)}
				/>
				<label htmlFor="hs-checked-checkbox" className="ms-3 text-sm text-gray-500">
					{t.rich('terms_and_conditions.label', {
						link1: (chunks) => (
							<Link href={'/'} className="font-medium text-[#1AAD19]">
								{chunks}
							</Link>
						),
						link2: (chunks) => (
							<Link href={'/'} className="font-medium text-[#1AAD19]">
								{chunks}
							</Link>
						),
					})}
				</label>
			</div>

			<div className="form-input-error space-y-1 indent-6">
				<div>{errors[termsAndConditions]?.message}</div>
			</div>
		</div>
	);
}
