import React from 'react';

/**
 * CountryInput component.
 *
 * @param {Object} props - The component props.
 * @param {string} props.label - The label for the input.
 * @param {Object} props.errors - The errors object from react-hook-form.
 * @return {JSX.Element} The CountryInput component.
 */
export default function CountryInput({ label, value }) {
	return (
		<div>
			<label className="mb-1 block text-sm text-gray-500">{label}</label>

			<input
				type="text"
				disabled={true}
				value={value}
				className="block w-full rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] disabled:pointer-events-none disabled:bg-gray-100 disabled:opacity-70"
			/>
		</div>
	);
}
