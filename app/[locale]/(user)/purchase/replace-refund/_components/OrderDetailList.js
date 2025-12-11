// 'use client';

// import ProductInfo from '../../../../[locale]/(user)/purchase/_components/ProductInfo';

// export function OrderDetailList({ orderId, order, type }) {
// 	return (
// 		<div className="w-full rounded-lg bg-white shadow">
// 			<div className="relative border-b border-dashed px-6 pb-3 pt-6">
// 				<div className="flex items-center justify-between border-b border-b-gray-300 pb-3">
// 					<div className="w-1/2 font-bold">
// 						{t('purchase.order_id')} #{orderId}
// 					</div>
// 					{/* <div className="w-1/2 truncate text-right font-medium text-[#1A3C40]">
// 						{t(`purchase.purchase_status_types.${orderStatus}`)}
// 					</div> */}
// 				</div>

// 				{order.orderItems.length > 0 ? (
// 					<div className="relative">
// 						<div className="grid grid-flow-row grid-cols-1">
// 							{order.orderItems.map((productItem, index) => {
// 								// const variation = productItem?.variations
// 								// 	.map(variation => `${variation?.name} ${variation?.value}`)
// 								// 	.join(', ');
// 								return (
// 									<div className="flex items-center" key={index}>
// 										<div className="w-full">
// 											<ProductInfo
// 												key={index}
// 												image={productItem?.orderItemProductImages[0]}
// 												brand={productItem?.brand}
// 												name={productItem?.name?.[locale]}
// 												// variation={variation}
// 												quantity={productItem?.orderItemQuantity}
// 												priceBeforeDiscount={
// 													productItem?.priceBeforeDiscount
// 												}
// 												orderPrice={productItem?.itemPrice}
// 											/>
// 										</div>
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
