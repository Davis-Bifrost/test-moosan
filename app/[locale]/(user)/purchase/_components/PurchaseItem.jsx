import { useLocale, useTranslations } from 'next-intl';
import React from 'react';

import CancelOrderButton from './CancelOrderButton';
import OrderReceivedButton from './OrderReceivedButton';
import PayOrderButton from './PayOrderButton';
import ProductInfo from './ProductInfo';
import RequestReturnRefundButton from './RequestReturnRefundButton';

import { Link } from '@/app/_i18n/routing';
import { getOrderDetailsLink, OrderStatus } from '@/app/_lib/enums/OrderStatus';
// import { getCountryDetailByLocale, getCurrencySymbol } from '@/app/_lib/utils';

/**
 * Renders a purchase item component.
 * @param item.item
 * @param {object} item - The purchase item object.
 * @param item.currentType
 * @returns {JSX.Element} The rendered purchase item component.
 */
export default function PurchaseItem({ item, currentType }) {
	const locale = useLocale();
	const t = useTranslations('PurchasePage');
	const tError = useTranslations('Error');

	const { orderId, orderNumber, orderStatus, transactionRef } = item;
	// const orderStatus = getOrderStatus(item?.status?.orderCurrentStatus);
	let link = `${getOrderDetailsLink(orderId, orderStatus)}`;

	// handle return refund link
	if (orderStatus === 'ORDER_REFUND_REQUESTED') {
		link = `${getOrderDetailsLink(orderId, orderStatus, 'not received')}`;
	} else if (orderStatus === 'ORDER_RETURN_REQUESTED') {
		link = `${getOrderDetailsLink(orderId, orderStatus, 'received')}`;
	}

	// mapping Link

	return (
		<div className="w-full rounded-lg bg-white shadow">
			<div className="relative border-b border-dashed px-6 pb-3 pt-6">
				<div className="flex items-center justify-between border-b border-b-gray-300 pb-3">
					<div className="w-1/2 font-bold text-[#1A3C40]">
						<Link href={link}>
							{t('order_id')} {orderNumber}
						</Link>
					</div>
					<div className="w-1/2 truncate text-right font-medium text-[#1A3C40]">
						{t(`purchase_status_types.${orderStatus}`)}
					</div>
				</div>

				{!item ? (
					<>{tError('INCOMPLETE_DATA_FROM_SERVER')}</>
				) : (
					<>
						<div className="relative">
							<Link href={link}>
								<div className="grid grid-flow-row grid-cols-1">
									{item?.orderItems?.map((productItem) => {
										const variation = productItem?.productAttributes
											.map(
												(attr) =>
													`${attr.attributeName[locale]}: ${attr.value[locale]}`
											)
											.join(', ');
										return (
											<ProductInfo
												key={productItem.orderItemId}
												image={productItem?.productImages}
												brand={'N/A'}
												name={productItem?.productName?.[locale]}
												variation={variation}
												quantity={productItem?.quantity}
												priceBeforeDiscount={productItem?.productPrice}
												orderPrice={productItem?.productPrice}
												t={t}
												currencySymbol={item.display.symbol}
											/>
										);
									})}
								</div>
							</Link>
						</div>
					</>
				)}
			</div>

			<div className="relative space-y-8 bg-[#fffefb] p-6">
				<div className="space-y-3">
					<div className="flex items-center justify-end space-x-3">
						<span className="mt-0.5">{t('order_total')}:</span>
						<span className="max-w-60 truncate text-2xl font-medium text-[#1A3C40]">
							{/* {currencyFormatter({
								amount: item?.info?.finalTotal,
								currency: item?.info?.currency,
							})} */}
							{/* {currencySymbol[localeCurrency]} */}
							{item?.display?.symbol}
							{item?.display?.totalAmount}
						</span>
					</div>
				</div>

				{orderStatus !== OrderStatus.order_unknown ? (
					<div className="flex items-center justify-end space-x-3">
						{orderStatus === 'ORDER_TO_PAY' && (
							<>
								<PayOrderButton
									orderId={orderId}
									orderStatus={orderStatus}
									data={item}
								/>
							</>
						)}

						{orderStatus === 'ORDER_TO_SHIP' && (
							// cancel button or request return refund button
							<>
								<RequestReturnRefundButton
									orderId={orderId}
									orderStatus={orderStatus}
								/>
								<CancelOrderButton orderId={orderId} orderStatus={orderStatus} />
							</>
						)}

						{orderStatus === 'ORDER_OUT_FOR_DELIVERY' && (
							<>
								<OrderReceivedButton orderId={orderId} orderStatus={orderStatus} />
								<RequestReturnRefundButton
									orderId={orderId}
									orderStatus={orderStatus}
								/>
							</>
						)}

						{/* {orderStatus === 'order_delivered' && (
							<>
								<RequestReturnRefundButton
									orderId={orderId}
									orderStatus={orderStatus}
								/>
								<CancelOrderButton orderId={orderId} orderStatus={orderStatus} />
							</>
						)} */}
					</div>
				) : null}
			</div>
		</div>
	);
}
