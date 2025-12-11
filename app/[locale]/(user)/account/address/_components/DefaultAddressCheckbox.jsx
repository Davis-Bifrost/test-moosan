import React from 'react';

import { isDefaultAddress } from '@/app/_lib/validation/addressSchema';

/**
 * Checkbox component for default address.
 *
 * @param {Object} props - The component props.
 * @param {string} props.label - The label for the checkbox.
 * @param {Function} props.register - The register function.
 * @return {JSX.Element} - The rendered component.
 */
export default function DefaultAddressCheckbox({ label, register }) {
	return (
		<div className="flex items-center">
			<input
				type="checkbox"
				className="cursor-pointer rounded border-gray-200 text-[#1A3C40] focus:ring-transparent disabled:pointer-events-none disabled:opacity-50"
				id="hs-default-address-checkbox"
				{...register(isDefaultAddress)}
			/>
			<label
				htmlFor="hs-default-address-checkbox"
				className="ms-3 cursor-pointer text-sm text-gray-500">
				{label}
			</label>
		</div>
	);
}
