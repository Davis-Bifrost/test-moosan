'use client';
import { useLocale, useTranslations } from 'next-intl';
import React from 'react';

import ProductInfo from '@/app/[locale]/(user)/purchase/_components/ProductInfo';
import { OrderStatus } from '@/app/_lib/enums/OrderStatus';
import { currencyFormatter, getCountryDetailByLocale, getCurrencySymbol } from '@/app/_lib/utils';
import { useGetOrderDetailsQuery } from '@/app/_redux/services/purchaseApi';

/**
 * Renders the order cancellation details.
 * @param {string} orderId - The ID of the order.
 * @returns {JSX.Element} The rendered order cancellation details.
 */
export default function OrderCancellationDetails({ orderId }) {
	const locale = useLocale();
	const t = useTranslations('PurchasePage');
	const tError = useTranslations('Error');
	const country = getCountryDetailByLocale(locale);
	const localeCurrency = country?.currency?.code;
	const { data, error, isLoading } = useGetOrderDetailsQuery({ orderId: orderId });
	const currencySymbol = getCurrencySymbol();
	const cancellationTime = data?.OrderStatusHistory?.find(
		(item) => item.status === OrderStatus.ORDER_CANCELLED
	)?.changedAt;

	if (error || ![OrderStatus.order_cancelled].includes(data?.orderCurrentStatus))
		return <NoRecord message={t('purchase.error.content_error')} />;
	if (isLoading) return <Loading />;

	return (
		<div className="relative space-y-3">
			<div className="w-full bg-gradient-to-r from-[#DCAF69] to-[#DCAF69] px-6 py-5">
				<h3 className="text-xl font-semibold text-[#1A3C40]">
					{t(`cancellation_label_completed`)}
				</h3>
				<h4 className="text-sm text-gray-600">
					{t(`cancellation_label_time`, {
						time: new Date(cancellationTime).toLocaleString('en-GB'),
					})}
				</h4>
			</div>

			<div className="w-full rounded-lg bg-white shadow">
				<div className="relative bg-white">
					<div className="border-b border-dashed px-6 pb-3 pt-6">
						{/* {data?.info?.orderItems?.length > 0 ? (
							<div className="grid grid-flow-row grid-cols-1">
								{data?.info?.orderItems?.map((productItem, index) => {
									const variation = productItem?.variations
										.map(
											(variation) => `${variation?.name} ${variation?.value}`
										)
										.join(', ');

									return (
										<ProductInfo
											key={index}
											image={productItem?.orderItemProductImages?.[0]}
											brand={productItem?.brand}
											name={productItem?.name?.[locale]}
											variation={variation}
											quantity={productItem?.orderItemQuantity}
											priceBeforeDiscount={productItem?.priceBeforeDiscount}
											orderPrice={productItem?.orderPrice}
										/>
									);
								})}
							</div>
						) : (
							// tError('INCOMPLETE_DATA_FROM_SERVER')
							<></>
						)} */}
						{!data || error ? (
							<>
								<>{tError('INCOMPLETE_DATA_FROM_SERVER')}</>{' '}
							</>
						) : (
							<>
								<div className="grid grid-flow-row grid-cols-1">
									{data?.orderItems?.map((productItem) => {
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
												currencySymbol={currencySymbol}
												localeCurrency={localeCurrency}
											/>
										);
									})}
								</div>
							</>
						)}
					</div>

					<div className="relative">
						<div className="flex items-center justify-end border-b border-dashed px-6">
							<div className="p-3 text-right text-sm text-gray-500">
								{t('shipping_fee')}
							</div>
							<div className="w-40 break-words border-l border-dashed p-3 text-right">
								{/* {currencyFormatter({
									amount: data?.shippingCharges,
									currency: 'MYR',
								})} */}
								{data?.shippingFee}
							</div>
						</div>
						<div className="flex items-center justify-end border-b border-dashed px-6">
							<div className="p-3 text-right text-sm text-gray-500">
								{t('moosan_points')}
							</div>
							<div className="w-40 break-words border-l border-dashed p-3 text-right">
								{/* {currencyFormatter({
									amount: data?.shippingCharges,
									currency: 'MYR',
								})} */}
								{data?.pointUsed}
							</div>
						</div>
						<div className="flex items-center justify-end border-b border-dashed px-6">
							<div className="p-3 text-right text-sm text-gray-500">
								{t('order_total')}
							</div>
							<div className="w-40 break-words border-l border-dashed p-3 text-right text-2xl font-medium text-[#1A3C40]">
								{/* {currencyFormatter({
									amount: data?.orderTotal,
									currency: 'MYR',
								})} */}
								{currencySymbol[localeCurrency]}
								{data?.totalAmount}
							</div>
						</div>

						<div className="flex items-center justify-end px-6">
							<div className="p-3 text-right text-sm text-gray-500">
								{t('payment_method')}
							</div>
							<div className="w-40 break-words border-l border-dashed p-3 text-right">
								{data?.paymentMethod || '-'}
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="w-full bg-white px-6 py-4 shadow">
				<span className="font-semibold">Reason: Need to input/change voucher code</span>
			</div>
		</div>
	);
}

const Loading = () => {
	return (
		<div className="text-center">
			<span className="loading loading-dots w-10 bg-[#1A3C40]" />
		</div>
	);
};

const NoRecord = ({ message }) => {
	return (
		<div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-white p-20 xl:min-h-[calc(100dvh-252px)]">
			<span className="text-lg">{message}</span>
		</div>
	);
};
