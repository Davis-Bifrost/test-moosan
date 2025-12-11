import { CheckCircleIcon } from '@heroicons/react/24/outline';
import React from 'react';

import { cn } from '@/app/_lib/utils';

const DangerAlert = ({ className, message = null }) => {
	const mergedClasses = cn(
		'text-red-800 rounded-lg border border-red-200 bg-red-50 p-3 text-sm',
		className
	);

	return (
		message && (
			<div className={mergedClasses} role="alert">
				<div className="flex">
					<h3 className="text-sm font-semibold">{message}</h3>
				</div>
			</div>
		)
	);
};

const SuccessAlert = ({ className, message = null }) => {
	const mergedClasses = cn(
		'text-green-800 rounded-lg border border-green-200 bg-green-50 p-3 text-sm',
		className
	);

	return (
		message && (
			<div className={mergedClasses} role="alert">
				<div className="flex">
					<div className="flex-shrink-0">
						<CheckCircleIcon className="h-5 w-5 flex-shrink-0" />
					</div>
					<div className="ms-4">
						<h3 className="text-sm font-semibold">{message}</h3>
					</div>
				</div>
			</div>
		)
	);
};

export { DangerAlert, SuccessAlert };
