import Image from 'next/image';
import React from 'react';
/**
 * @param {object} props
 * @param {Array} props.selectedItems - List of selected items
 * @param {Array} props.finalQuantities - The quantities selected for the items
 * @param {Function} props.editItems - Function to go back and edit the selected items
 * @param {string} props.locale - The current locale
 * @param {object} props.orderData - Order data containing pricing and symbol
 * @param {Function} props.t - Translation function
 * @param props.handleSetSelectedItems
 * @param props.handleSetSelectedQuantities
 */
export default function SelectedItemsDisplay({
	selectedItems,
	finalQuantities,
	editItems,
	handleSetSelectedItems,
	handleSetSelectedQuantities,
	locale,
	orderData,
	t,
}) {
	return (
		<div>
			{selectedItems && (
				<>
					{selectedItems.map((item, index) => {
						return (
							<div
								key={item.orderItemId}
								className="flex items-start space-x-4 border-b border-gray-200 p-4">
								<div className="flex w-full items-start space-x-4">
									<Image
										src={`/images/mall/${item.productImages[0]}`}
										alt={item.productName[`${locale}`]}
										width={90}
										height={90}
										className="rounded-md"
									/>
									<div className="flex flex-col space-y-2">
										<p className="text-xlg font-semibold text-gray-900">
											{item.productName[`${locale}`]}
										</p>
										<p>
											{orderData?.display?.symbol}
											{item.productPrice}
										</p>
									</div>
									<div className="flex flex-grow justify-end">
										<p className="text-lg font-semibold">
											x{finalQuantities[index]}
										</p>
									</div>
								</div>
							</div>
						);
					})}
					<div className="flex justify-end">
						<div className="px-4 py-6">
							<button
								onClick={() => {
									editItems();
									handleSetSelectedItems();
									handleSetSelectedQuantities();
								}}
								className="w-full rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2 text-lg font-semibold text-white sm:w-auto">
								{t('request_return_refund.edit_button')}
							</button>
						</div>
					</div>
				</>
			)}
		</div>
	);
}
