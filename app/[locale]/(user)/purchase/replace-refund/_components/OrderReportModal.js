// 'use client';

// import { faClose } from '@fortawesome/free-solid-svg-icons';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { useRouter } from 'next/navigation';
// import { forwardRef, useImperativeHandle, useState } from 'react';

// import { OrderStatus, getOrderDetailsLink } from '@/app/_lib/enums/OrderStatus';
// import { cn } from '@/app/_lib/utils';

// const OrderReportModal = ({ orderId, lng }, ref) => {
// 	const router = useRouter();
// 	const [showModal, setShowModal] = useState(false);

// 	useImperativeHandle(ref, () => ({
// 		open: () => setShowModal(true),
// 		close: () => setShowModal(false),
// 		toggle: () => setShowModal(prev => !prev),
// 	}));

// 	const handleOrderReport = async type => {
// 		let link;
// 		if (type === 'refund') {
// 			link = `/${lng}${getOrderDetailsLink(orderId, OrderStatus.order_refund_requested)}`;
// 		} else if (type === 'replace') {
// 			link = `/${lng}${getOrderDetailsLink(
// 				orderId,
// 				OrderStatus.order_replacement_requested
// 			)}`;
// 		}
// 		router.push(link);
// 	};

// 	if (!showModal) return null;

// 	return (
// 		<dialog id="order_report_modal" className={cn('modal', { 'modal-open': showModal })}>
// 			<div className="modal-box rounded-lg bg-white p-10">
// 				<div className="mb-8 flex justify-between">
// 					<h1 className="text-dark-green text-2xl">How can we help?</h1>
// 					<FontAwesomeIcon
// 						icon={faClose}
// 						size="xl"
// 						className="text-dark-green cursor-pointer"
// 						onClick={() => setShowModal(false)}
// 					/>
// 				</div>
// 				<div
// 					className="mb-8 cursor-pointer border-2 border-[rgba(0,0,0,0.1)] px-5 py-4"
// 					onClick={() => handleOrderReport('refund')}>
// 					<p className="text-dark-green mb-2 text-lg font-semibold">
// 						I have received all of my items but there are issues
// 					</p>
// 					<p className="text-[rgba(0,0,0,0.5)]">
// 						I received item(s) with issues such as physical damaged, malfunction, wrong
// 						color / size / model, not true to listing images, etc
// 					</p>
// 				</div>

// 				<div
// 					className="cursor-pointer border-2 border-[rgba(0,0,0,0.1)] px-5 py-4"
// 					onClick={() => handleOrderReport('replace')}>
// 					<p className="text-dark-green mb-2 text-lg font-semibold">
// 						I didn&apos;t receive some / all of my items
// 					</p>
// 					<p className="text-[rgba(0,0,0,0.5)]">
// 						Missing parcels / quantities / items, etc
// 					</p>
// 				</div>
// 			</div>
// 		</dialog>
// 	);
// };

// export default forwardRef(OrderReportModal);
