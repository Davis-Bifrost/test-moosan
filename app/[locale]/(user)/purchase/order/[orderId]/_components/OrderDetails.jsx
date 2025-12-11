'use client';
import { useLocale, useTranslations } from 'next-intl';
import React from 'react';
import { IoLocationOutline } from 'react-icons/io5';

import ManageOrderButtons from '@/app/[locale]/(user)/purchase/_components/ManageOrderButtons';
import OrderStatusStepper from '@/app/[locale]/(user)/purchase/_components/OrderStatusStepper';
import ProductInfo from '@/app/[locale]/(user)/purchase/_components/ProductInfo';
// import { getOrderStatus } from '@/app/_lib/enums/OrderStatus';
// import { getCountryDetailByLocale, getCurrencySymbol } from '@/app/_lib/utils';
import { useGetOrderDetailsQuery } from '@/app/_redux/services/purchaseApi';

/**
 * Renders the order details component.
 * @param {string} orderId - The ID of the order.
 * @returns {React.ReactElement} The rendered order details component.
 */
export default function OrderDetails({ orderId }) {
	const locale = useLocale();
	const t = useTranslations('PurchasePage');
	const tError = useTranslations('Error');

	const { data, error, isLoading } = useGetOrderDetailsQuery({ data: { orderId }, locale });
	// const country = getCountryDetailByLocale(locale);
	// const currencySymbol = getCurrencySymbol();
	const currencySymbol = data?.display?.symbol;
	if (isLoading) return <Loading />;
	if (error) return <NoRecord message={t('purchase.error.content_error')} />;

	const orderStatus = data?.orderStatus;
	const orderNumber = data?.orderNumber;
	const transactionRef = data?.transactionRef;

	return (
		<div className="relative">
			<div className="w-full rounded-lg bg-white shadow">
				<OrderHeader t={t} orderNumber={orderNumber} orderStatus={orderStatus} />
				<OrderStatusStepper orderStatus={orderStatus} order={data} />
				{/* <ManageOrderButtons
					orderId={orderId}
					addressId={addressId}
					orderStatus={orderStatus}
				/> */}

				<ManageOrderButtons
					orderId={orderId}
					orderStatus={orderStatus}
					transactionRef={transactionRef}
					data={data}
				/>
				<OrderAddress t={t} data={data} />
				<OrderItems
					tError={tError}
					data={data}
					locale={locale}
					t={t}
					currencySymbol={currencySymbol}
				/>
				<OrderSummary t={t} data={data} currencySymbol={currencySymbol} />
			</div>
		</div>
	);
}

const OrderHeader = ({ t, orderNumber, orderStatus }) => (
	<div className="relative border-b border-dashed px-6 pb-3 pt-6">
		<div className="flex items-center justify-between pb-3">
			<div className="font-bold">
				{t('order_id')} {orderNumber}
			</div>
			<div className="font-medium text-[#1A3C40]">
				{t(`purchase_status_types.${orderStatus}`)}
			</div>
		</div>
	</div>
);

const OrderAddress = ({ t, data }) => {
	const selectedAddress = data?.shippingAddress;
	return (
		<div className="relative w-full p-6">
			<div className="flex items-center space-x-3">
				<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-b from-[#417D7A] to-[#1A3C40]">
					<IoLocationOutline className="h-6 w-6 text-white" />
				</div>
				<h3 className="font-bold text-[#1A3C40]">{t('delivery_address')}</h3>
			</div>

			{/* Display the selected address */}
			<div className="mt-3 flex flex-col space-y-4 p-4 sm:flex-row sm:space-x-4 sm:space-y-0">
				{/* Name and Phone */}
				<div className="flex flex-col">
					<p className="font-semibold text-[#1A3C40]">{selectedAddress.fullName}</p>
					<p className="font-semibold text-[#1A3C40]">
						(+{selectedAddress.idd}) {selectedAddress.phoneNumber}
					</p>
				</div>

				{/* Address lines (horizontal on both mobile and desktop) */}
				<div className="flex flex-1 flex-row flex-wrap justify-center font-semibold text-[#1A3C40]">
					<p>{selectedAddress.addressLine1}, </p>
					{selectedAddress.addressLine2 && (
						<p className="ml-1">{selectedAddress.addressLine2}, </p>
					)}
					<p className="ml-1">{`${selectedAddress.postalCode}, ${selectedAddress.city}, ${selectedAddress.state}`}</p>
				</div>

				{/* Clickable label to open SwitchAddress */}
				{/* <p
					className="cursor-pointer text-[#1A3C40] underline"
					onClick={() => setShowSwitchAddress(true)} // Toggle the modal
				>
					{tMall('checkout.checkout_label_Change')}
				</p> */}
				{/* <button> dd</button> */}
			</div>
			<div className="mt-4 w-full border-t-4 border-gray-200"></div>
		</div>
	);
};

const OrderItems = ({ tError, data, locale, t, currencySymbol }) => (
	<div className="relative">
		<div className="border-b border-dashed px-6 pb-3 pt-6">
			{data?.orderItems?.length > 0 ? (
				<div className="grid grid-flow-row grid-cols-1">
					{data?.orderItems?.map((productItem) => {
						const variation = productItem?.productAttributes
							.map((attr) => `${attr.attributeName[locale]}: ${attr.value[locale]}`)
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
							/>
						);
					})}
				</div>
			) : (
				tError('INCOMPLETE_DATA_FROM_SERVER')
			)}
		</div>
	</div>
);

const OrderSummary = ({ t, data, currencySymbol }) => (
	<div className="relative">
		<div className="flex items-center justify-end border-b border-dashed px-6">
			<div className="p-3 text-right text-sm text-gray-500">{t('merchandise_subtotal')}</div>
			<div className="w-40 break-words border-l border-dashed p-3 text-right">
				{/* {currencySymbol[localeCurrency]} */}
				{currencySymbol}
				{/* {data?.subtotalProductPrice} */}
				{data?.display?.subtotalProductPrice}
			</div>
		</div>
		<div className="flex items-center justify-end border-b border-dashed px-6">
			<div className="p-3 text-right text-sm text-gray-500">{t('shipping_fee')}</div>
			<div className="w-40 break-words border-l border-dashed p-3 text-right">
				{/* {currencySymbol[localeCurrency]} */}
				{currencySymbol}
				{/* {data?.shippingFee} */}
				{data?.display?.shippingFee}
			</div>
		</div>
		<div className="flex items-center justify-end border-b border-dashed px-6">
			<div className="p-3 text-right text-sm text-gray-500">{t('moosan_points')}</div>
			<div className="w-40 break-words border-l border-dashed p-3 text-right">
				{/* {data?.pointUsed} */}
				{data?.display?.pointUsed}
			</div>
		</div>
		<div className="flex items-center justify-end border-b border-dashed px-6">
			<div className="p-3 text-right text-sm text-gray-500">{t('order_total')}</div>
			<div className="w-40 break-words border-l border-dashed p-3 text-right text-2xl font-medium text-[#1A3C40]">
				{/* {currencySymbol[localeCurrency]} */}
				{currencySymbol}
				{/* {data?.totalAmount} */}
				{data?.display?.totalAmount}
			</div>
		</div>
		<div className="flex items-center justify-end px-6">
			<div className="p-3 text-right text-sm text-gray-500">{t('payment_method')}</div>
			<div className="w-40 break-words border-l border-dashed p-3 text-right">
				{data?.paymentMethod || '-'}
			</div>
		</div>
	</div>
);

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
