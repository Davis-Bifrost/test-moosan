import React from 'react';

import { state } from '@/app/_lib/validation/addressSchema';

/**
 * StateInput component.
 *
 * @param {Object} props - Component props.
 * @param {string} props.label - The label for the input.
 * @param {Function} props.register - The register function from react-hook-form.
 * @param {Object} props.errors - The errors object from react-hook-form.
 * @return {JSX.Element} - The StateInput component.
 */
export default function StateInput({ label, register, errors }) {
	return (
		<div>
			<label className="mb-1 block text-sm text-gray-500">{label}</label>

			<input
				type="text"
				className="block w-full rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:opacity-50"
				{...register(state)}
			/>

			<div className="form-input-error space-y-1">
				<div>{errors[state]?.message}</div>
			</div>
		</div>
	);
}
