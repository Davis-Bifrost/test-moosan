import { Eye, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';

/**
 * PasswordInput component.
 * @param {object} props - The component props.
 * @param {Function} props.register - The register function.
 * @param {object} props.errors - The errors object.
 * @param {boolean} props.showValidationHint - Whether to show the validation hint.
 * @param {string} props.label - Password label
 * @returns {JSX.Element} The PasswordInput component.
 */
export default function PasswordInput({
	label,
	register,
	registerName,
	errors,
	showValidationHint,
}) {
	const t = useTranslations('AuthenticationPage');

	const [isShowPassword, setIsShowPassword] = useState(false);

	return (
		<div>
			<label className="mb-2 block text-sm text-gray-500">{label}</label>

			<div className="relative">
				<input
					type={isShowPassword ? 'text' : 'password'}
					className="block w-full rounded-lg border-gray-200 px-4 py-3 pe-14 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
					placeholder={t('password.placeholder')}
					{...register(registerName)}
				/>
				<button
					type="button"
					className="absolute end-1 top-0 rounded-e-md p-3 text-gray-500"
					onClick={() => setIsShowPassword(!isShowPassword)}>
					{isShowPassword ? <Eye size={20} /> : <EyeOff size={20} />}
				</button>
			</div>

			{!!showValidationHint && (
				<div className="px-1 py-1 text-xs text-gray-500">
					<ul className="list-inside list-none">
						<li className="relative ml-5 before:absolute before:-left-5 before:top-0 before:content-['\2014']">
							{t('password.validation_hint')}
						</li>
					</ul>
				</div>
			)}

			<div className="form-input-error">
				<div>{errors[registerName]?.message}</div>
			</div>
		</div>
	);
}
