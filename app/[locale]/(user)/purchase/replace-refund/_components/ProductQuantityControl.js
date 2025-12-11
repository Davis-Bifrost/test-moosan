import React from 'react';

/**
 *
 * @param root0
 * @param root0.t
 * @param root0.quantities
 * @param root0.index
 * @param root0.item
 * @param root0.handleIncrement
 * @param root0.handleDecrement
 */
export default function ProductQuantityControl({
	t,
	quantities,
	index,
	item,
	handleIncrement,
	handleDecrement,
}) {
	// Check if the current item is deselected and set the quantity to 0
	const isItemDeselected = quantities[index] === 0;

	return (
		<div className="flex items-center justify-between pt-4">
			<p className="text-base text-gray-700">
				{t('request_return_refund.affected_quantity')}
			</p>
			<div className="flex items-center space-x-2">
				{/* Decrement button */}
				<button
					onClick={() => handleDecrement(index)}
					disabled={isItemDeselected || quantities[index] <= 1}
					className={`rounded-l bg-gray-300 px-3 py-2 text-gray-700 ${isItemDeselected || quantities[index] <= 1 ? 'cursor-not-allowed opacity-50' : ''}`}>
					-
				</button>

				{/* Display quantity */}
				<p className="px-4 text-base text-gray-700">{quantities[index] || item.quantity}</p>

				{/* Increment button */}
				<button
					onClick={() => handleIncrement(index)}
					disabled={isItemDeselected || quantities[index] >= item.quantity}
					className={`rounded-r bg-gray-300 px-3 py-2 text-gray-700 ${isItemDeselected || quantities[index] >= item.quantity ? 'cursor-not-allowed opacity-50' : ''}`}>
					+
				</button>
			</div>
		</div>
	);
}
