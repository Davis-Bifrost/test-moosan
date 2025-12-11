export const RefundStatus = {
	PENDING: 'PENDING',
	CANCELLED: 'CANCELLED',
	REFUND_REQUESTED: 'REQUESTED',
	REFUND_APPROVED: 'APPROVED',
	REFUND_REJECTED: 'REJECTED',
	REFUND_INITIATED: 'INITIATED',
	REFUND_COMPLETED: 'COMPLETED',
	refund_unknown: 'refund_unknown', //UNKNOWN
};

/**
 *
 * @param status
 */
export function getRefundStatus(status) {
	return RefundStatus[status] || RefundStatus.refund_unknown;
}
