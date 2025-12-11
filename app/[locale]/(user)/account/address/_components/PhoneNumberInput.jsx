import React from 'react';

import { phoneNumber } from '@/app/_lib/validation/addressSchema';

/**
 * Renders a phone number input field.
 *
 * @param {Object} props - The component props.
 * @param {string} props.label - The label for the input field.
 * @param {Function} props.register - The register function from react-hook-form.
 * @param {Object} props.errors - The errors object from react-hook-form.
 * @param {string} props.defaultIdd - The default idd for the phone number.
 * @return {JSX.Element} - The rendered component.
 */
export default function PhoneNumberInput({ label, register, errors, defaultIdd }) {
	return (
		<div>
			<label className="mb-1 block text-sm text-gray-500">{label}</label>
			<div className="relative">
				<div className="absolute inset-y-0 start-0 flex items-center ps-px">
					<div className="relative w-20 border-b-0 border-l-0 border-r-[1px] border-t-0 border-r-gray-200 text-center">
						<div className="text-sm opacity-50">+{defaultIdd}</div>
					</div>
				</div>
				<input
					type="text"
					className="block w-full rounded-lg border-gray-200 px-4 py-3 ps-28 text-sm shadow-sm focus:z-10 focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
					{...register(phoneNumber)}
				/>
			</div>

			<div className="form-input-error space-y-1">
				<div>{errors[phoneNumber]?.message}</div>
			</div>
		</div>
	);
}
