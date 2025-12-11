import React from 'react';

/**
 *
 * @param root0
 * @param root0.orderData
 * @param root0.selectedItems
 * @param root0.finalQuantities
 * @param root0.t
 */
export default function RefundDetails({ t, orderData, selectedItems, finalQuantities }) {
	return (
		<div className="space-y-6 rounded-md bg-white p-6 shadow-md">
			<h2 className="text-start text-2xl font-bold">{t('return_refund_details.title')}</h2>
			<div className="flex flex-col gap-6">
				<div className="flex gap-4">
					<div className="flex w-1/3 flex-col">
						<label htmlFor="refund-amount" className="text-lg">
							{t('return_refund_details.item_subtotal')}
						</label>
					</div>
					<div className="flex-1">
						<p className="text-xl font-semibold">
							{orderData?.display.symbol}
							{selectedItems.reduce(
								(sum, item, index) =>
									sum + finalQuantities[index] * item.productPrice,
								0
							) || 0}
						</p>
					</div>
				</div>

				<div className="flex gap-4">
					<div className="flex w-1/3 flex-col">
						<label htmlFor="refund-amount" className="text-lg">
							{t('return_refund_details.shipping_total')}
						</label>
					</div>
					<div className="flex-1">
						<p className="text-xl font-semibold">
							{orderData?.display.symbol}
							{orderData.shippingFee}
						</p>
					</div>
				</div>

				<div className="flex gap-4">
					<div className="flex w-1/3 flex-col">
						<label htmlFor="refund-method" className="text-lg">
							{t('return_refund_details.refund_method')}
						</label>
					</div>
					<div className="flex-1">
						<p>{orderData?.paymentMethod}</p>
					</div>
				</div>
				<div className="flex items-center justify-end gap-8">
					<p className="text-lg"> {t('return_refund_details.actual_refund_amount')}</p>
					<p className="text-2xl font-bold text-red-500">
						{orderData?.display.symbol}
						{selectedItems.reduce(
							(sum, item, index) => sum + finalQuantities[index] * item.productPrice,
							0
						) + (orderData.shippingFee || 0) || 0}
					</p>
				</div>
			</div>
		</div>
	);
}
