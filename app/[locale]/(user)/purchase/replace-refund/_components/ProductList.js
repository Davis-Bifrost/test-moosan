import Image from 'next/image';
import React from 'react';

import ProductQuantityControl from './ProductQuantityControl';

/**
 *
 * @param root0
 * @param root0.orderItems
 * @param root0.selectedProducts
 * @param root0.handleProductChange
 * @param root0.handleIncrement
 * @param root0.handleDecrement
 * @param root0.selectAll
 * @param root0.handleSelectAllChange
 * @param root0.handleConfirm
 * @param root0.locale
 * @param root0.t
 * @param root0.orderData
 * @param root0.quantities
 */
export default function ProductList({
	orderItems,
	selectedProducts,
	handleProductChange,
	handleIncrement,
	handleDecrement,
	selectAll,
	handleSelectAllChange,
	handleConfirm,
	locale,
	t,
	orderData,
	quantities,
}) {
	return (
		<div>
			{orderItems.map((item, index) => (
				<div
					key={item.orderItemId}
					className="flex items-start space-x-4 border-b border-gray-200 p-4">
					{/* Checkbox */}
					<input
						type="checkbox"
						id={`select-product-${index}`}
						name="select-product"
						className="form-checkbox text-teal-500"
						checked={selectedProducts[index]}
						onChange={() => handleProductChange(index)}
					/>

					{/* Product details */}
					<div className="flex w-full items-start space-x-4">
						{/* Image */}
						<Image
							src={`/images/mall/${item.productImages[0]}`}
							alt={item.productName[`${locale}`]}
							width={90}
							height={90}
							className="rounded-md"
						/>

						{/* Text details */}
						<div className="flex w-full flex-col">
							<div className="flex items-center justify-between">
								<p className="text-xl font-semibold text-gray-900">
									{item.productName[`${locale}`]}
								</p>
								<p className="text-lg font-semibold text-gray-900">
									x{item.quantity}
								</p>
							</div>
							<div className="flex items-center justify-between">
								<p className="pt-6 text-sm text-teal-500">
									{t(`purchase_status_types.${orderData?.orderStatus}`)}
								</p>
								<p className="pt-6 text-base">
									{orderData?.display?.symbol}
									{item.productPrice}
								</p>
							</div>
							{/* Quantity control */}
							<ProductQuantityControl
								t={t}
								quantities={quantities}
								index={index}
								item={item}
								handleIncrement={handleIncrement}
								handleDecrement={handleDecrement}
							/>
						</div>
					</div>
				</div>
			))}

			<div className="flex items-center justify-between">
				{/* Select All */}
				<div className="flex items-center space-x-4 px-4 py-6">
					<input
						type="checkbox"
						id="select-all"
						name="select-all"
						className="form-checkbox text-teal-500"
						checked={selectAll}
						onChange={handleSelectAllChange}
					/>
					<h3>
						{t('request_return_refund.select_all_button')} ({orderItems.length})
					</h3>
				</div>
				{/* Confirm Button */}
				<div className="px-4 py-6">
					<button
						onClick={handleConfirm}
						className="w-full rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2 text-lg font-semibold text-white sm:w-auto">
						{t('request_return_refund.confirm_button')}
					</button>
				</div>
			</div>
		</div>
	);
}
