import {
	DocumentTextIcon,
	TruckIcon,
	InboxArrowDownIcon,
	CheckIcon,
	BanknotesIcon,
} from '@heroicons/react/24/outline';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { OrderStatus } from '@/app/_lib/enums/OrderStatus';
import { cn } from '@/app/_lib/utils';

/**
 * Renders the order status stepper component.
 * @param {object} props - The component props.
 * @param {string} props.orderStatus - The order status.
 * @param {object} props.order - The order object.
 * @returns {JSX.Element} The rendered component.
 */
export default function OrderStatusStepper({ orderStatus, order }) {
	const t = useTranslations('PurchasePage');
	// Define `orderStatusSteps` inside `OrderStatusStepper` with `createdAt`
	// const orderStatusSteps = [
	// 	{
	// 		icon: DocumentTextIcon,
	// 		statusText: 'purchase_status_steps.order_placed',
	// 		status: [OrderStatus.ORDER_PLACED],
	// 	},
	// 	{
	// 		icon: TruckIcon,
	// 		statusText: 'purchase_status_steps.order_to_pay',
	// 		status: [OrderStatus.ORDER_TO_PAY],
	// 	},
	// 	{
	// 		icon: TruckIcon,
	// 		statusText: 'purchase_status_steps.order_shipped_out',
	// 		status: [OrderStatus.ORDER_TO_SHIP],
	// 	},
	// 	{
	// 		icon: InboxArrowDownIcon,
	// 		statusText: 'purchase_status_steps.order_to_receive',
	// 		status: [OrderStatus.ORDER_OUT_FOR_DELIVERY, OrderStatus.ORDER_DELIVERED],
	// 	},
	// 	{
	// 		icon: CheckIcon,
	// 		statusText: 'purchase_status_steps.order_completed',
	// 		status: [OrderStatus.ORDER_COMPLETED],
	// 	},
	// ];
	const getDisplayText = (defaultTextKey, alternateTextKey, status) => {
		const statusExists = order.orderStatusHistory.some((item) => item.status === status);
		return t(statusExists ? alternateTextKey : defaultTextKey);
	};

	const orderStatusSteps = [
		{
			icon: DocumentTextIcon,
			statusText: t('purchase_status_steps.ORDER_PLACED'),
			status: [OrderStatus.ORDER_PLACED],
			time: getStatusTime(order.orderStatusHistory, OrderStatus.ORDER_PLACED),
		},
		{
			icon: BanknotesIcon,
			statusText: getDisplayText(
				'purchase_status_types.ORDER_TO_PAY',
				'purchase_status_steps.ORDER_PAID',
				OrderStatus.ORDER_PAID
			),
			status: [OrderStatus.ORDER_TO_PAY, OrderStatus.ORDER_PAID],
			time: getStatusTime(order.orderStatusHistory, OrderStatus.ORDER_PAID),
		},
		{
			icon: TruckIcon,
			statusText: getDisplayText(
				'purchase_status_types.ORDER_TO_SHIP',
				'purchase_status_steps.ORDER_SHIPPED_OUT',
				OrderStatus.ORDER_SHIPPED_OUT
			),
			status: [OrderStatus.ORDER_TO_SHIP, OrderStatus.ORDER_SHIPPED_OUT],
			time: getStatusTime(order.orderStatusHistory, OrderStatus.ORDER_SHIPPED_OUT),
		},
		{
			icon: InboxArrowDownIcon,
			// Handle the dual-status logic for this step
			statusText: (() => {
				// If the order history already has ORDER_COMPLETED, keep displaying ORDER_DELIVERED
				if (order.orderStatus === OrderStatus.ORDER_COMPLETED) {
					const hasDelivered = order.orderStatusHistory.some(
						(item) => item.status === OrderStatus.ORDER_DELIVERED
					);
					if (hasDelivered) {
						return t('purchase_status_steps.ORDER_DELIVERED');
					}
				}

				// Default logic for ORDER_DELIVERED or ORDER_OUT_FOR_DELIVERY
				if (order.orderStatus === OrderStatus.ORDER_DELIVERED) {
					return t('purchase_status_steps.ORDER_DELIVERED');
				}

				return getDisplayText(
					'purchase_status_types.ORDER_OUT_FOR_DELIVERY',
					'purchase_status_steps.ORDER_RECEIVED',
					OrderStatus.ORDER_RECEIVED
				);
			})(),
			status: [OrderStatus.ORDER_OUT_FOR_DELIVERY, OrderStatus.ORDER_DELIVERED],
			time: (() => {
				// Prioritize the ORDER_DELIVERED timestamp
				const deliveredTime = getStatusTime(
					order.orderStatusHistory,
					OrderStatus.ORDER_DELIVERED
				);
				if (deliveredTime) return deliveredTime;
				return getStatusTime(order.orderStatusHistory, OrderStatus.ORDER_OUT_FOR_DELIVERY);
			})(),
		},
		{
			icon: CheckIcon,
			statusText: t('purchase_status_steps.ORDER_COMPLETED'),
			status: [OrderStatus.ORDER_COMPLETED],
			time: getStatusTime(order.orderStatusHistory, OrderStatus.ORDER_COMPLETED),
		},
	];

	const progressPercentage = getProgressPercentage(orderStatus, orderStatusSteps);

	return (
		<div className="relative m-6">
			<div className="relative flex-row flex-nowrap justify-between space-y-5 md:flex md:space-y-0">
				{orderStatusSteps.map((item, index) => {
					const { isActive, isCompleted } = getStatusStep(
						item?.status,
						orderStatus,
						orderStatusSteps
					);

					return (
						<StatusItem
							key={index}
							icon={item.icon}
							statusText={item.statusText}
							isActive={isActive}
							isCompleted={isCompleted}
							time={item.time}
						/>
					);
				})}
			</div>

			<ProgressBar
				progressPercentage={progressPercentage}
				orderStatusSteps={orderStatusSteps}
			/>

			<div className="m-10"></div>
			<div className="mt-4 w-full border-t-4 border-gray-200"></div>
		</div>
	);
}

const getStatusTime = (history, status) => {
	if (!history) return null;
	const historyItem = history.find((item) => item.status === status);

	return historyItem ? historyItem.changedAt : null;
};
const getStatusStep = (stepstatus, currentStatus, orderStatusSteps) => {
	const currentIndex = orderStatusSteps.findIndex((step) => step.status.includes(currentStatus));
	const stepIndex = orderStatusSteps.findIndex((step) =>
		step.status.some((status) => stepstatus.includes(status))
	);

	return {
		isActive: stepIndex === currentIndex,
		isCompleted: stepIndex < currentIndex,
	};
};

const getProgressPercentage = (currentStatus, orderStatusSteps) => {
	const currentIndex = orderStatusSteps.findIndex((step) => step.status.includes(currentStatus));
	const progressPercentage = (currentIndex / (orderStatusSteps.length - 1)) * 100;

	return progressPercentage > 100 || progressPercentage < 0 ? 0 : progressPercentage;
};

const StatusItem = ({ icon: HeroIcon, statusText, isActive, isCompleted, time }) => {
	return (
		<div className="flex w-full items-center justify-start space-x-5 md:block md:w-40 md:items-stretch md:justify-normal md:space-x-0 md:space-y-5">
			<div
				className={cn(
					'relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-4 border-green-400 bg-white md:mx-auto',
					{ 'bg-green-400': isActive && !isCompleted },
					{ 'border-gray-300': !isActive && !isCompleted }
				)}>
				<HeroIcon
					className={cn(
						'h-7 w-7 text-green-400',
						{ 'text-white': isActive && !isCompleted },
						{ 'text-gray-300': !isActive && !isCompleted }
					)}
				/>
			</div>

			<div className="text-center text-sm">{statusText}</div>
			{time && (
				<div className="text-center text-xs text-gray-500">
					{new Date(time).toLocaleString('en-GB')}
				</div>
			)}
		</div>
	);
};

const ProgressBar = ({ progressPercentage, orderStatusSteps }) => {
	return (
		<div
			className={`absolute inset-y-0 left-7 my-8 h-[calc((64px+20px)*${
				orderStatusSteps.length - 1
			})] w-1.5 overflow-hidden rounded-full bg-gray-200 md:inset-x-0 md:top-8 md:mx-20 md:my-0 md:flex md:h-1.5 md:w-[calc(100%-160px)]`}
			role="progressbar"
			aria-valuenow={progressPercentage}
			aria-valuemin="0"
			aria-valuemax="100">
			<div
				className="block justify-center overflow-hidden whitespace-nowrap rounded-full bg-green-400 text-center text-xs text-white md:hidden"
				style={{
					height: `${progressPercentage}%`,
					transition: 'height 1s cubic-bezier(.4,0,.2,1)',
				}}
			/>

			<div
				className="hidden flex-col justify-center overflow-hidden whitespace-nowrap rounded-full bg-green-400 text-center text-xs text-white md:block"
				style={{
					width: `${progressPercentage}%`,
					transition: 'width 1s cubic-bezier(.4,0,.2,1)',
				}}
			/>
		</div>
	);
};
