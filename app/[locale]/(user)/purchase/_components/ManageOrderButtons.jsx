import React from 'react';

import CancelOrderButton from './CancelOrderButton';
import OrderReceivedButton from './OrderReceivedButton';
import PayOrderButton from './PayOrderButton';
import RequestReturnRefundButton from './RequestReturnRefundButton';

import { OrderStatus } from '@/app/_lib/enums/OrderStatus';

/**
 * Renders the manage order buttons.
 * @param {string} orderId - The ID of the order.
 * @param {string} addressId - The ID of the address.
 * @param {string} orderStatus - The status of the order.
 * @returns {React.ReactNode} - The rendered manage order buttons.
 */
export default function ManageOrderButtons({ orderId, orderStatus, transactionRef, data }) {
	const renderButtons = () => {
		switch (orderStatus) {
			case OrderStatus.ORDER_TO_PAY:
				return (
					<>
						<div className="flex justify-end border-b border-dashed px-6 py-3">
							<PayOrderButton
								orderId={orderId}
								orderStatus={orderStatus}
								data={data}
							/>{' '}
							{/* To Pay button */}
						</div>
					</>
				);
			case OrderStatus.ORDER_TO_SHIP:
				return (
					<>
						<div className="flex justify-end border-b border-dashed px-6 py-3">
							<CancelOrderButton orderId={orderId} orderStatus={orderStatus} />{' '}
						</div>
					</>
				);
			case OrderStatus.ORDER_OUT_FOR_DELIVERY:
			case OrderStatus.ORDER_DELIVERED:
				return (
					<>
						<div className="flex justify-end border-b border-dashed px-6 py-3">
							<OrderReceivedButton orderId={orderId} orderStatus={orderStatus} />{' '}
						</div>
					</>
				);
			case OrderStatus.ORDER_COMPLETED:
				return <></>;
		}
	};

	return <>{renderButtons()}</>;
}

// export default function ManageOrderButtons({ orderId, addressId, orderStatus }) {
// 	const buttonList = [
// 		{
// 			key: 'cancel_order',
// 			condition: [OrderStatus.order_to_ship].includes(orderStatus),
// 			component: (
// 				<div className="flex justify-end border-b border-dashed px-6 py-3">
// 					<CancelOrderButton orderId={orderId} orderStatus={orderStatus} />
// 				</div>
// 			),
// 		},
// 		{
// 			key: 'order_received/return_refund',
// 			condition: [OrderStatus.ORDER_OUT_FOR_DELIVERY, OrderStatus.ORDER_DELIVERED].includes(
// 				orderStatus
// 			),
// 			component: (
// 				<>
// 					<div className="flex justify-end border-b border-dashed px-6 py-3">
// 						<OrderReceivedButton
// 							orderId={orderId}
// 							addressId={addressId}
// 							orderStatus={orderStatus}
// 						/>
// 					</div>

// 					<div className="flex justify-end border-b border-dashed px-6 py-3">
// 						<RequestReturnRefundButton orderId={orderId} orderStatus={orderStatus} />
// 					</div>
// 				</>
// 			),
// 		},
// 	];

// 	return buttonList?.map((item) =>
// 		item?.condition ? <div key={item?.key}>{item?.component}</div> : null
// 	);
// }
