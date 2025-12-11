import { ArrowPathIcon, CheckIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';
import { useTranslations } from 'next-intl';
import React from 'react';

import { RefundStatus } from '@/app/_lib/enums/RefundStatus';
import { cn } from '@/app/_lib/utils';

const RefundStatusStepper = ({ refundStatus, returnRefundRequest }) => {
	const t = useTranslations('PurchasePage');

	const getDisplayText = (defaultTextKey, alternateTextKey, status) => {
		const mappedStatus = Object.keys(statusMapping).find(
			(key) => statusMapping[key] === status
		);

		const statusExists = returnRefundRequest.refundStatusHistory.some(
			(item) => item.status === mappedStatus
		);

		return t(statusExists ? alternateTextKey : defaultTextKey);
	};

	const refundStatusSteps = [
		// pending / requested
		{
			icon: ArrowPathIcon,
			statusText: getDisplayText(
				'refund_status_types.PENDING',
				'refund_status_steps.REFUND_REQUESTED',
				RefundStatus.REFUND_REQUESTED
			),
			status: [RefundStatus.PENDING, RefundStatus.REFUND_REQUESTED],
			time: getStatusTime(
				returnRefundRequest.refundStatusHistory,
				RefundStatus.REFUND_REQUESTED
			),
		},
		// approved / rejected
		{
			icon: CheckIcon,
			statusText: getDisplayText(
				'refund_status_types.REFUND_REJECTED',
				'refund_status_steps.REFUND_APPROVED',
				RefundStatus.REFUND_APPROVED
			),
			status: [RefundStatus.REFUND_APPROVED, RefundStatus.REFUND_APPROVED],
			time: getStatusTime(
				returnRefundRequest.refundStatusHistory,
				RefundStatus.REFUND_APPROVED
			),
		},
		// refund initiated / refund completed
		{
			icon: CurrencyDollarIcon,
			statusText: getDisplayText(
				'refund_status_types.REFUND_INITIATED',
				'refund_status_steps.REFUND_COMPLETED',
				RefundStatus.REFUND_COMPLETED
			),
			status: [RefundStatus.REFUND_COMPLETED, RefundStatus.REFUND_INITIATED],
			time: getStatusTime(
				returnRefundRequest.refundStatusHistory,
				RefundStatus.REFUND_COMPLETED
			),
		},
	];

	// Calculate progress percentage with `returnStatusSteps` as a parameter
	const progressPercentage = getProgressPercentage(refundStatus, refundStatusSteps);

	return (
		<div className="relative m-6 p-4">
			<div className="relative flex-row flex-nowrap justify-between space-y-5 md:flex md:space-y-0">
				{refundStatusSteps.map((item, index) => {
					const { isActive, isCompleted } = getStatusStep(
						item?.status,
						refundStatus,
						refundStatusSteps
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
				refundStatusSteps={refundStatusSteps}
			/>
		</div>
	);
};

const statusMapping = {
	PENDING: 'PENDING',
	CANCELLED: 'CANCELLED',
	REFUND_REQUESTED: 'REQUESTED',
	REFUND_APPROVED: 'APPROVED',
	REFUND_REJECTED: 'REJECTED',
	REFUND_INITIATED: 'INITIATED',
	REFUND_COMPLETED: 'COMPLETED',
	return_unknown: 'return_unknown',
};

const getStatusTime = (history, status) => {
	if (!history) return null;

	const mappedStatus = Object.keys(statusMapping).find((key) => statusMapping[key] === status);

	const historyItem = history.find((item) => item.status === mappedStatus);

	return historyItem ? historyItem.changedAt : null;
};

const getStatusStep = (stepstatus, currentStatus, refundStatusSteps) => {
	const currentIndex = refundStatusSteps.findIndex((step) => step.status.includes(currentStatus));
	const stepIndex = refundStatusSteps.findIndex((step) =>
		step.status.some((status) => stepstatus.includes(status))
	);

	return {
		isActive: stepIndex === currentIndex,
		isCompleted: stepIndex < currentIndex,
	};
};

const getProgressPercentage = (currentStatus, refundStatusSteps) => {
	const currentIndex = refundStatusSteps.findIndex((step) => step.status.includes(currentStatus));
	const progressPercentage = (currentIndex / (refundStatusSteps.length - 1)) * 100;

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

const ProgressBar = ({ progressPercentage, refundStatusSteps }) => {
	return (
		<div
			className={`absolute inset-y-0 left-7 my-8 h-[calc((64px+20px)*${
				refundStatusSteps.length - 1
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

export default RefundStatusStepper;
