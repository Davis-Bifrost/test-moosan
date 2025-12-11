import { useTranslations } from 'next-intl';
import React from 'react';

/**
 * Renders a confirm password input field.
 *
 * @param {Object} props - The component props.
 * @param {string} props.confirmPassword - The confirm password value.
 * @param {function} props.register - The register function.
 * @param {Object} props.errors - The errors object.
 * @return {JSX.Element} - The rendered component.
 */
export default function ConfirmPassword({ confirmPassword, register, errors }) {
	const t = useTranslations('AccountPage');

	return (
		<div>
			<label className="mb-2 block text-sm text-gray-500">
				{t('login_security.password.confirm_password.label')}
			</label>

			<input
				type="password"
				className="block w-64 rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
				{...register(confirmPassword)}
			/>

			{!!errors[confirmPassword] ? (
				<span className="form-input-error">{errors[confirmPassword]?.message}</span>
			) : null}
		</div>
	);
}
