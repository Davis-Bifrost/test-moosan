// 'use client';

// import { usePathname, useRouter } from 'next/navigation';
// import { useRef, useState } from 'react';
// import { useForm } from 'react-hook-form';

// import { OrderDetailList } from './OrderDetailList';
// import OrderReportModal from './OrderReportModal';

// import { SubmitButton } from '@/app/components/Buttons';
// import { getLocalData } from '@/app/helpers/localStorageHelper';
// import { currencyFormatter } from '@/app/_lib/utils';
// import {
// 	useGetOrderProblemReasonQuery,
// 	useGetOrderRefundProblemSolutionQuery,
// 	useReportProblemOrderMutation,
// } from '@/app/_redux/services/purchaseApi';

// export function OrderRefundDetailContainer() {
// 	const router = useRouter();
// 	const reportOrderModalRef = useRef();
// 	const path = usePathname();
// 	const [isSubmit, setIsSubmit] = useState(false);
// 	const order = JSON.parse(getLocalData('replace-refund-data'));

// 	const getOrderId = () => {
// 		const pathname = path.split('/');
// 		const orderId = parseInt(pathname[pathname.length - 1]);
// 		return orderId;
// 	};

// 	const { register, setValue, unregister, handleSubmit } = useForm();

// 	const { data: problemReasons, isSuccess: isProblemReasonsSuccess } =
// 		useGetOrderProblemReasonQuery();
// 	const { data: problemSolution, isSuccess: isProblemSolutionSuccess } =
// 		useGetOrderRefundProblemSolutionQuery();
// 	const [reportProblem] = useReportProblemOrderMutation();

// 	const [selectedReason, setSelectedReason] = useState(null);

// 	const getReasonId = e => {
// 		const reasonId = e.target.value;
// 		const reason = problemReasons.find(r => r.id === parseInt(reasonId));
// 		setSelectedReason(reason);
// 		setValue('reason', reasonId);
// 		if (reason.ReasonTypeAttributes.length < 1) {
// 			unregister('reason-attributes');
// 		}
// 	};

// 	const getTotalRefundPrice = () => {
// 		let totalRefundPrice = 0;
// 		for (const x in order?.orderItems) {
// 			if (order) {
// 				if (x < order?.orderItems?.length) {
// 					totalRefundPrice = totalRefundPrice + order?.orderItems[x]?.itemPrice;
// 				}
// 			}
// 		}
// 		return totalRefundPrice;
// 	};

// 	const assignOrderItem = () => {
// 		const orderData = [];
// 		for (const x in order?.orderItems) {
// 			if (order) {
// 				if (x < order?.orderItems?.length) {
// 					// assign order item
// 					const data = {
// 						orderItemId: order?.orderItems[x]?.orderItemId,
// 						paymentMethodId: order?.orderItems[x]?.paymentMethodId ?? 1,
// 					};
// 					orderData.push(data);
// 				}
// 			}
// 		}
// 		return orderData;
// 	};

// 	const createRefundRequest = async refundData => {
// 		// /api/order/report-problem-in-order/{orderId}
// 		setIsSubmit(true);

// 		const orderItem = assignOrderItem();
// 		const orderId = getOrderId();
// 		console.log(orderItem);

// 		try {
// 			const response = await reportProblem({
// 				orderId: orderId.toString(),
// 				solutionId: 1,
// 				reasonId: refundData?.reason,
// 				description: refundData?.comments,
// 				reasonAttributeId: refundData?.reason,
// 				refundOrderDetails: orderItem,
// 			}).unwrap();
// 			console.log(response);
// 		} catch (error) {
// 			console.error('rejected', error);
// 		} finally {
// 			setIsSubmit(false);
// 			const callbackUrl = `/purchase?listType=RETURN_REFUND`;
// 			router.push(callbackUrl);
// 		}
// 	};

// 	const onSubmit = refundData => {
// 		console.log(refundData);
// 		createRefundRequest(refundData);
// 	};

// 	if (isProblemReasonsSuccess && isProblemSolutionSuccess) {
// 		console.log(order);
// 		return (
// 			<>
// 				<OrderReportModal ref={reportOrderModalRef} orderId={getOrderId()} />
// 				<div className="m-auto mb-5 flex w-[80%] flex-wrap items-center justify-between rounded-lg bg-white p-8 px-5">
// 					<div className="mr-5">
// 						<h1 className="text-dark-green max-w-[80%] text-2xl font-bold">
// 							Return and Refund: I have received my items but there are issues
// 						</h1>
// 						<p className="max-w-[80%] text-lg text-[rgba(0,0,0,0.5)]">
// 							I received item(s) with issues such as physical damaged, malfunction,
// 							wrong color / size / model, not true to listing images, etc.
// 						</p>
// 					</div>
// 					<span
// 						className="cursor-pointer text-sm text-blue-800"
// 						onClick={() => reportOrderModalRef?.current?.open()}>
// 						Change
// 					</span>
// 				</div>

// 				<div className="m-auto mb-5 w-[80%] items-center justify-between rounded-lg bg-white p-8 px-5">
// 					<h1 className="text-dark-green max-w-[80%] text-2xl font-bold">
// 						Item(s) you want to refund
// 					</h1>
// 					<OrderDetailList type="refund" orderId={getOrderId()} order={order} />
// 				</div>

// 				<form onSubmit={handleSubmit(onSubmit)}>
// 					<div className="m-auto mb-5 w-[80%] items-center justify-between rounded-lg bg-white p-8 px-5">
// 						<h1 className="text-dark-green mb-5 max-w-[80%] text-2xl font-bold">
// 							Why do you want to refund?
// 						</h1>
// 						<div className="mb-5 flex flex-wrap items-center">
// 							<p className="mr-14">
// 								<span className="mr-1 text-red-500">*</span>Reason:
// 							</p>
// 							<select
// 								className="w-auto max-w-full"
// 								onChange={e => getReasonId(e)}
// 								{...register('reason')}>
// 								{problemReasons.map((reason, index) => {
// 									return (
// 										<option key={index} value={reason.id}>
// 											{reason.description}
// 										</option>
// 									);
// 								})}
// 							</select>
// 						</div>
// 						{selectedReason?.ReasonTypeAttributes.length > 0 ? (
// 							<div className="mb-5 flex flex-wrap items-center">
// 								<p className="mr-14">
// 									<span className="mr-1 text-red-500">*</span>Reason Attributes:
// 								</p>
// 								<select
// 									className="w-auto max-w-full"
// 									{...register('reason-attributes')}>
// 									{selectedReason.ReasonTypeAttributes.map((attr, index) => {
// 										return (
// 											<option key={index} value={attr.id}>
// 												{attr.value}
// 											</option>
// 										);
// 									})}
// 								</select>
// 							</div>
// 						) : (
// 							''
// 						)}
// 						<div className="mb-5 flex flex-wrap items-center pl-2">
// 							<p className="mr-12">Solution:</p>
// 							<p title={problemSolution.description}>{problemSolution.name}</p>
// 						</div>
// 						<div className="mb-5 flex flex-wrap items-center pl-2">
// 							<p className="mr-8">Comments:</p>
// 							<textarea
// 								placeholder="Leave your comments here (Optional)"
// 								rows={5}
// 								cols={50}
// 								{...register('comments')}
// 							/>
// 						</div>
// 						<div className="flex flex-wrap items-start pl-2">
// 							<p className="mr-16">Images: </p>
// 							<div>
// 								<input
// 									type="file"
// 									accept="image/jpeg, image/png"
// 									multiple
// 									className="mb-2 mr-5 block"
// 									{...register('image')}
// 								/>
// 								<span className="text-sm font-semibold text-red-500">
// 									* Only JPEG or PNG files are allowed!
// 								</span>
// 							</div>
// 						</div>
// 					</div>

// 					<div className="m-auto mb-5 w-[80%] items-center justify-between rounded-lg bg-white p-8 px-5">
// 						<h1 className="text-dark-green mb-5 max-w-[80%] text-2xl font-bold">
// 							How would you like to be refunded?
// 						</h1>
// 						<div className="mb-5 flex flex-wrap items-center">
// 							<p className="mr-5">Refund Amount:</p>
// 							<p className="text-xl font-bold">
// 								{currencyFormatter({
// 									amount: getTotalRefundPrice(),
// 									currency: 'MYR',
// 								})}
// 							</p>
// 						</div>
// 						<div className="mb-5 flex flex-wrap items-center">
// 							<p className="mr-8">Refund To:</p>
// 							<p>Credit Card</p>
// 						</div>
// 						<div className="mb-5 flex flex-wrap items-center justify-end border-b border-t border-[rgba(0,0,0,0.2)] py-5">
// 							<p className="mr-4 text-lg font-semibold">Actual Refund Amount</p>
// 							<p className="text-xl text-red-500">
// 								{currencyFormatter({
// 									amount: getTotalRefundPrice(),
// 									currency: 'MYR',
// 								})}
// 							</p>
// 						</div>
// 						<SubmitButton
// 							className="ml-auto"
// 							buttonText="Submit"
// 							isLoading={isSubmit}
// 						/>
// 					</div>
// 				</form>
// 			</>
// 		);
// 	}
// }
