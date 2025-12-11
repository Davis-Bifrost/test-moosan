import React, { JSX } from 'react';

/**
 * Shipping Section Component with Dropdown for selecting shipping options.
 * @param {object} root0 - Props for the ShippingSection component.
 * @param {Function} root0.t - Translation function for localization.
 * @param {string} root0.currencySymbol - Symbol for the currency (e.g., "$", "€").
 * @param {Array} root0.shippingOptions - List of available shipping options.
 * @param {string} root0.selectedShippingOptionId - Currently selected shipping option ID.
 * @param {Function} root0.handleShippingSelection - Callback to handle the selected shipping option.
 * @param {string} root0.locale - Current locale for translations.
 * @param {string} root0.shipping - Shipping cost to display.
 * @returns {JSX.Element} The rendered ShippingSection component.
 */
export default function ShippingSection({
	t,
	shipping,
	currencySymbol,
	shippingOptions,
	selectedShippingOptionId,
	handleShippingSelection,
	locale,
}) {
	// Handle dropdown change
	const handleSelectionChange = (event) => {
		const selectedId = event.target.value;
		handleShippingSelection(selectedId); // tells parent
	};

	return (
		<div className="flex w-full items-center justify-end p-4">
			<h2 className="text-xl font-semibold text-[#1A3C40]">
				{t('checkout.checkout_label_Shipping_Option')}
			</h2>
			{/* Dropdown in the delivery section */}
			<div className="ml-4 flex flex-col items-center">
				{shippingOptions && shippingOptions.length > 0 ? (
					<select
						className="appearance-none border-transparent bg-transparent text-gray-800 focus:border-transparent focus:outline-none focus:ring-0"
						value={selectedShippingOptionId || ''}
						onChange={handleSelectionChange}>
						{shippingOptions.map((option) => (
							<option
								key={option.shippingOptionId}
								value={option.shippingOptionId}
								className="px-20 py-16 text-gray-700 hover:bg-gray-100">
								{`${option.name[locale]}`}

								{/* {t('checkout.checkout_label_receive_by')} */}
							</option>
						))}
					</select>
				) : (
					<p className="mt-2 text-sm text-gray-600">
						{t('checkout.no_shipping_options_available')}
					</p>
				)}
			</div>
			<div className="ml-12 text-lg font-medium text-gray-800">
				{currencySymbol}
				{shipping}
			</div>
		</div>
	);
}
