import {
	ArrowPathIcon,
	CheckIcon,
	ArchiveBoxIcon,
	MagnifyingGlassIcon,
	CurrencyDollarIcon,
} from '@heroicons/react/24/outline';
import { useTranslations } from 'next-intl';
import React from 'react';

import { ReturnRefundStatus } from '@/app/_lib/enums/ReturnRefundStatus';
import { cn } from '@/app/_lib/utils';

const RefundReturnStatusStepper = ({ returnStatus, returnRefundRequest }) => {
	const t = useTranslations('PurchasePage');

	const getDisplayText = (defaultTextKey, alternateTextKey, status) => {
		const mappedStatus = Object.keys(statusMapping).find(
			(key) => statusMapping[key] === status
		);

		const statusExists = returnRefundRequest.returnStatusHistory.some(
			(item) => item.status === mappedStatus
		);

		return t(statusExists ? alternateTextKey : defaultTextKey);
	};

	const returnRefundStatusSteps = [
		// pending /in review
		{
			icon: ArrowPathIcon,
			statusText: getDisplayText(
				'return_status_types.PENDING',
				'return_status_steps.IN_REVIEW',
				ReturnRefundStatus.IN_REVIEW
			),
			status: [ReturnRefundStatus.PENDING, ReturnRefundStatus.IN_REVIEW],
			time: getStatusTime(
				returnRefundRequest.returnStatusHistory,
				ReturnRefundStatus.IN_REVIEW
			),
		},
		// approved / rejected
		{
			icon: CheckIcon,
			statusText: getDisplayText(
				'return_status_types.REJECTED',
				'return_status_steps.APPROVED',
				ReturnRefundStatus.APPROVED
			),
			status: [ReturnRefundStatus.APPROVED, ReturnRefundStatus.REJECTED],
			time: getStatusTime(
				returnRefundRequest.returnStatusHistory,
				ReturnRefundStatus.APPROVED
			),
		},
		// return received / return cancelled
		{
			icon: ArchiveBoxIcon,
			statusText: getDisplayText(
				'return_status_types.RETURN_CANCELLED',
				'return_status_steps.RETURN_RECEIVED',
				ReturnRefundStatus.RETURN_RECEIVED
			),
			status: [ReturnRefundStatus.RETURN_RECEIVED, ReturnRefundStatus.CANCELLED],
			time: getStatusTime(
				returnRefundRequest.returnStatusHistory,
				ReturnRefundStatus.RETURN_RECEIVED
			),
		},
		// item validated
		{
			icon: MagnifyingGlassIcon,
			statusText: t('return_status_types.ITEM_VALIDATED'),
			status: [ReturnRefundStatus.ITEM_VALIDATED],
			time: getStatusTime(
				returnRefundRequest.returnStatusHistory,
				ReturnRefundStatus.ITEM_VALIDATED
			),
		},

		// refund initiated / refund completed
		{
			icon: CurrencyDollarIcon,
			statusText: getDisplayText(
				'return_status_types.REFUNDED',
				'return_status_steps.COMPLETED',
				ReturnRefundStatus.COMPLETED
			),
			status: [ReturnRefundStatus.COMPLETED, ReturnRefundStatus.REFUNDED],
			time: getStatusTime(
				returnRefundRequest.returnStatusHistory,
				ReturnRefundStatus.COMPLETED
			),
		},
	];

	// Calculate progress percentage with `returnStatusSteps` as a parameter
	const progressPercentage = getProgressPercentage(returnStatus, returnRefundStatusSteps);

	return (
		<div className="relative m-6 p-4">
			<div className="relative flex-row flex-nowrap justify-between space-y-5 md:flex md:space-y-0">
				{returnRefundStatusSteps.map((item, index) => {
					const { isActive, isCompleted } = getStatusStep(
						item?.status,
						returnStatus,
						returnRefundStatusSteps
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
				returnStatusSteps={returnRefundStatusSteps}
			/>
		</div>
	);
};

const statusMapping = {
	PENDING: 'PENDING',
	IN_REVIEW: 'IN_REVIEW',
	RETURN_CANCELLED: 'CANCELLED',
	APPROVED: 'APPROVED',
	REJECTED: 'REJECTED',
	RETURN_RECEIVED: 'RETURN_RECEIVED',
	ITEM_VALIDATED: 'ITEM_VALIDATED',
	REFUND_INITIATED: 'REFUNDED',
	REFUND_COMPLETED: 'COMPLETED',
	return_unknown: 'return_unknown',
};

const getStatusTime = (history, status) => {
	if (!history) return null;

	const mappedStatus = Object.keys(statusMapping).find((key) => statusMapping[key] === status);

	const historyItem = history.find((item) => item.status === mappedStatus);

	return historyItem ? historyItem.changedAt : null;
};

const getStatusStep = (stepstatus, currentStatus, returnStatusSteps) => {
	const currentIndex = returnStatusSteps.findIndex((step) => step.status.includes(currentStatus));
	const stepIndex = returnStatusSteps.findIndex((step) =>
		step.status.some((status) => stepstatus.includes(status))
	);

	return {
		isActive: stepIndex === currentIndex,
		isCompleted: stepIndex < currentIndex,
	};
};

const getProgressPercentage = (currentStatus, returnStatusSteps) => {
	const currentIndex = returnStatusSteps.findIndex((step) => step.status.includes(currentStatus));
	const progressPercentage = (currentIndex / (returnStatusSteps.length - 1)) * 100;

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

const ProgressBar = ({ progressPercentage, returnStatusSteps }) => {
	return (
		<div
			className={`absolute inset-y-0 left-7 my-8 h-[calc((64px+20px)*${
				returnStatusSteps.length - 1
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

export default RefundReturnStatusStepper;
