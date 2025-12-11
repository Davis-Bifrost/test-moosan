// 'use client';

// import { Link } from '@/app/_i18n/routing';

// import ProductInfo from '../../../../[locale]/(user)/purchase/_components/ProductInfo';

// import { getOrderDetailsLink, getOrderStatus } from '@/app/_lib/enums/OrderStatus';

// export function OrderSelectionList({
// 	orderData,
// 	lng,
// 	selectItems,
// 	deselectItems,
// 	checkIfItemSelected,
// }) {
// 	const orderStatus = getOrderStatus(orderData.orderCurrentStatus);
// 	const link = `/${lng}${getOrderDetailsLink(orderData.id, orderStatus)}`;

// 	return (
// 		<div className="w-full rounded-lg bg-white shadow">
// 			<div className="relative border-b border-dashed px-6 pb-3 pt-6">
// 				<div className="flex items-center justify-between border-b border-b-gray-300 pb-3 pl-6">
// 					<div className="w-1/2 font-bold">
// 						{t('purchase.order_id')} #{orderData.id}
// 					</div>
// 					{/* <div className="w-1/2 truncate text-right font-medium text-[#1A3C40]">
// 						{t(`purchase.purchase_status_types.${orderStatus}`)}
// 					</div> */}
// 				</div>

// 				{orderData?.OrderItems?.length > 0 ? (
// 					<div className="relative">
// 						<div className="grid grid-flow-row grid-cols-1">
// 							{orderData?.OrderItems?.map((productItem, index) => {
// 								// const variation = productItem?.variations
// 								// 	.map(variation => `${variation?.name} ${variation?.value}`)
// 								// 	.join(', ');

// 								return (
// 									<div className="flex items-center" key={index}>
// 										<input
// 											type="checkbox"
// 											className="mr-3"
// 											onClick={() => {
// 												checkIfItemSelected(productItem.orderItemId)
// 													? deselectItems(productItem.orderItemId)
// 													: selectItems(productItem.orderItemId);
// 											}}
// 											checked={checkIfItemSelected(productItem.orderItemId)}
// 										/>
// 										<Link href={link} className="w-full">
// 											<ProductInfo
// 												key={index}
// 												image={productItem?.orderItemProductImages[0]}
// 												brand={productItem?.brand}
// 												name={productItem?.name?.[lng]}
// 												// variation={variation}
// 												quantity={productItem?.orderItemQuantity}
// 												priceBeforeDiscount={
// 													productItem?.priceBeforeDiscount
// 												}
// 												orderPrice={productItem?.itemPrice}
// 											/>
// 										</Link>
// 									</div>
// 								);
// 							})}
// 						</div>
// 					</div>
// 				) : (
// 					t('INCOMPLETE_DATA_FROM_SERVER')
// 				)}
// 			</div>
// 		</div>
// 	);
// }
