import { LoaderCircle } from 'lucide-react';
import React from 'react';

import { cn } from '@/app/_lib/utils';

const SubmitButton = ({ className, isLoading, isDisabled, onClick, buttonText }) => {
	const mergedClasses = cn(
		'flex h-10 min-w-28 select-none items-center justify-center rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-7 py-2.5 text-sm text-white hover:opacity-95 disabled:opacity-75',
		className
	);
	return (
		<button className={mergedClasses} onClick={onClick} disabled={isDisabled || isLoading}>
			{isLoading ? (
				<LoaderCircle className="animate-spin" size={20} />
			) : (
				<span>{buttonText}</span>
			)}
		</button>
	);
};

export { SubmitButton };
