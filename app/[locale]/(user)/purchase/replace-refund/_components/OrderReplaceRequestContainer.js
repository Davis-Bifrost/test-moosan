// 'use client';

// import { usePathname } from 'next/navigation';
// import { useRef } from 'react';

// import OrderReportModal from './OrderReportModal';
// import { OrderRequestSelection } from './OrderRequestSelection';

// export function OrderReplaceRequestContainer({ lng }) {
// 	const reportOrderModalRef = useRef();
// 	const path = usePathname();

// 	const getOrderId = () => {
// 		const pathname = path.split('/');
// 		const orderId = parseInt(pathname[pathname.length - 1]);
// 		return orderId;
// 	};

// 	return (
// 		<>
// 			<OrderReportModal ref={reportOrderModalRef} lng={lng} orderId={getOrderId()} />
// 			<div className="m-auto mb-5 flex w-[80%] flex-wrap items-center justify-between rounded-lg bg-white p-8 px-5">
// 				<div className="mr-5">
// 					<h1 className="text-dark-green text-2xl font-bold">
// 						Replacement: I didn&apos;t receive some / all of my items
// 					</h1>
// 					<p className="max-w-[80%] text-lg text-[rgba(0,0,0,0.5)]">
// 						Missing parcels / quantities / items, etc
// 					</p>
// 				</div>
// 				<span
// 					className="cursor-pointer text-sm text-blue-800"
// 					onClick={() => reportOrderModalRef?.current?.open()}>
// 					Change
// 				</span>
// 			</div>

// 			<div className="m-auto w-[80%] items-center justify-between rounded-lg bg-white p-8 px-5">
// 				<div className="mb-5">
// 					<h1 className="text-dark-green max-w-[80%] text-2xl font-bold">
// 						What do you want to replace?
// 					</h1>
// 					<p className="text-lg text-[rgba(0,0,0,0.5)]">
// 						If you have multiple products to replace, please submit all products in a
// 						single request
// 					</p>
// 				</div>
// 				<OrderRequestSelection lng={lng} type="replacement" />
// 			</div>
// 		</>
// 	);
// }
