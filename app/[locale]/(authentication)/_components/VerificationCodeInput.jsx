import { LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { verificationCode } from '@/app/_lib/validation/authSchema';

/**
 * Renders the VerificationCodeInput component.
 * @param {object} props - The component props.
 * @param {Function} props.register - The register function.
 * @param {object} props.errors - The errors object.
 * @param {Function} props.handleGetVerificationCode - The handleGetVerificationCode function.
 * @param {boolean} props.isLoading - Indicates if the component is loading.
 * @param {boolean} props.isSuccess - Indicates if the component is successful.
 * @returns {JSX.Element} The rendered VerificationCodeInput component.
 */
export default function VerificationCodeInput({
	register,
	errors,
	handleGetVerificationCode,
	isLoading,
	isSuccess,
}) {
	const t = useTranslations('AuthenticationPage');

	return (
		<div className="relative">
			<div className="relative grid grid-cols-5 grid-rows-1 gap-4">
				<div className="col-span-3">
					<label className="mb-2 block text-sm text-gray-500">
						{t('verification_code.label')}
					</label>
					<input
						type="text"
						className="block w-full rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
						{...register(verificationCode)}
					/>

					<div className="form-input-error space-y-1">
						<div>{errors[verificationCode]?.message}</div>
					</div>
				</div>

				<div className="col-span-2">
					<div className="block h-7" />

					<GetVerificationCodeButton
						onClick={handleGetVerificationCode}
						isLoading={isLoading}
						buttonText={t('signup.verification_code_button')}
					/>
				</div>
			</div>

			<VerificationCodeSuccessAlert
				isSuccess={isSuccess}
				buttonText={t('signup.verification_code_sent')}
			/>
		</div>
	);
}

const VerificationCodeSuccessAlert = ({ isSuccess, buttonText }) => {
	return (
		!!isSuccess && (
			<div
				className="mt-3 rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm text-teal-800"
				role="alert">
				<div className="flex">
					<div className="flex-shrink-0">
						<svg
							className="mt-1 h-4 w-4 flex-shrink-0 text-teal-800"
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round">
							<path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
							<path d="m9 12 2 2 4-4" />
						</svg>
					</div>

					<div className="ms-3">{buttonText}</div>
				</div>
			</div>
		)
	);
};

const GetVerificationCodeButton = ({ onClick, isLoading, buttonText }) => {
	return (
		<button
			onClick={onClick}
			className="h-[46px] w-full rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] text-sm text-white disabled:opacity-75"
			disabled={isLoading}>
			{isLoading ? (
				<div className="flex items-center justify-center">
					<LoaderCircle className="animate-spin" />
				</div>
			) : (
				<span>{buttonText}</span>
			)}
		</button>
	);
};
