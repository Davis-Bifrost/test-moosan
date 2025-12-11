export const OrderStatus = {
	ORDER_PLACED: 'ORDER_PLACED', // ORDER_PLACED
	ORDER_TO_PAY: 'ORDER_TO_PAY',
	ORDER_PAID: 'ORDER_PAID',
	ORDER_TO_SHIP: 'ORDER_TO_SHIP', // TO_SHIP
	ORDER_OUT_FOR_DELIVERY: 'ORDER_OUT_FOR_DELIVERY', // TO_RECEIVE
	ORDER_DELIVERED: 'ORDER_DELIVERED', // TO_RECEIVE
	ORDER_RECEIVED: 'ORDER_RECEIVED',
	ORDER_SHIPPED_OUT: 'ORDER_SHIPPED_OUT',
	ORDER_COMPLETED: 'ORDER_COMPLETED', // COMPLETED
	ORDER_CANCELLED: 'ORDER_CANCELLED', // CANCELLED
	ORDER_REFUND_REQUESTED: 'ORDER_REFUND_REQUESTED', // RETURN_REFUND
	order_refund_confirmation: 'order_refund_confirmation', // RETURN_REFUND
	ORDER_REFUNDED: 'ORDER_REFUNDED', // RETURN_REFUND
	ORDER_REFUND_REQUEST_CANCELLED: 'ORDER_REFUND_REQUEST_CANCELLED', // RETURN_REFUND
	ORDER_REPLACE_REQUESTED: 'ORDER_REPLACE_REQUESTED', // REPLACEMENT
	order_replacement_confirmation: 'order_replacement_confirmation', // REPLACEMENT
	ORDER_REPLACED: 'ORDER_REPLACED', // REPLACEMENT
	ORDER_REPLACE_REQUEST_CANCELLED: 'ORDER_REPLACE_REQUEST_CANCELLED', // REPLACEMENT
	ORDER_RETURN_REQUESTED: 'ORDER_RETURN_REQUESTED', // RETURN
	order_unknown: 'order_unknown', // UNKNOWN
};

/**
 * Get the order status based on the provided status.
 * @param {string} status - The status of the order.
 * @returns {string} - The corresponding order status.
 */
export function getOrderStatus(status) {
	return OrderStatus[status] || OrderStatus.order_unknown;
}

/**
 * Get the link for the order details based on the order status.
 * @param {string} orderId - The ID of the order.
 * @param {string} status - The status of the order.
 * @param issueType
 * @returns {string} - The link for the order details.
 */
export function getOrderDetailsLink(orderId, status, issueType) {
	switch (status) {
		case OrderStatus.ORDER_CANCELLED:
			return `/purchase/cancellation/${orderId}`;
		case OrderStatus.ORDER_REFUND_REQUESTED:
			return `/purchase/return-refund/detail/${orderId}?issue=${issueType}`;
		// case OrderStatus.ORDER
		// case OrderStatus.order_refund_confirmation:
		// 	return `/purchase/return-refund/detail/${orderId}?issue=not received`;
		case OrderStatus.ORDER_RETURN_REQUESTED:
			return `/purchase/return-refund/detail/${orderId}?issue=${issueType}`;
		case OrderStatus.order_refund_request_cancelled:
		// case OrderStatus.order_replacement_requested:
		// 	return `/purchase/replace-refund/replace-request/${orderId}`;
		// case OrderStatus.order_replacement_confirmation:
		// 	return `/purchase/replace-refund/replace-detail/${orderId}`;
		// case OrderStatus.order_replaced:
		// case OrderStatus.order_replacement_request_cancelled:
		default:
			return `/purchase/order/${orderId}`;
	}
}
