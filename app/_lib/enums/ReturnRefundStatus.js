export const ReturnRefundStatus = {
	PENDING: 'PENDING',
	IN_REVIEW: 'IN_REVIEW',
	CANCELLED: 'CANCELLED',
	APPROVED: 'APPROVED',
	REJECTED: 'REJECTED',
	RETURN_RECEIVED: 'RETURN_RECEIVED',
	ITEM_VALIDATED: 'ITEM_VALIDATED',
	REFUNDED: 'REFUNDED',
	COMPLETED: 'COMPLETED',
	return_unknown: 'return_unknown', //UNKNOWN
};

/**
 *
 * @param status
 */
export function getReturnRefundStatus(status) {
	return ReturnRefundStatus[status] || ReturnRefundStatus.return_unknown;
}
