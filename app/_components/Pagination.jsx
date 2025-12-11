import {
	ChevronLeftIcon,
	ChevronDoubleLeftIcon,
	ChevronRightIcon,
	ChevronDoubleRightIcon,
} from '@heroicons/react/24/solid';
import React from 'react';

import { cn } from '@/app/_lib/utils';

/**
 * Pagination component.
 *
 * @param {number} limit - The number of items per page.
 * @param {number} offset - The offset of the current page.
 * @param {number} totalCount - The total count of items.
 * @param {function} nextPage - The function to go to the next page.
 * @param {function} previousPage - The function to go to the previous page.
 * @param {function} goToPage - The function to go to a specific page.
 * @return {JSX.Element|null} The pagination component.
 */
export default function Pagination({
	limit,
	offset,
	totalCount = 0,
	nextPage,
	previousPage,
	goToPage,
}) {
	const maxJumperPages = 5;
	const maxButtonPages = 5;
	const currentPage = Math.floor(offset / limit) + 1;
	const totalPages = Math.ceil(totalCount / limit);

	let startPage = Math.max(2, currentPage - Math.floor(maxButtonPages / 2));
	let endPage = Math.min(totalPages - 1, startPage + maxButtonPages - 1);

	if (endPage - startPage + 1 < maxButtonPages) {
		if (currentPage < Math.ceil(maxButtonPages / 2) + 1) {
			startPage = 2;
			endPage = Math.min(totalPages - 1, maxButtonPages + 1);
		} else {
			startPage = Math.max(2, totalPages - maxButtonPages);
		}
	}

	return totalPages > 1 ? (
		<nav className="flex items-center gap-x-1">
			<PreviousPage onClick={previousPage} disabled={currentPage === 1} />

			<div className="flex items-center gap-x-1">
				<GoToPage
					page={1}
					onClick={() => goToPage(1)}
					className={1 === currentPage && 'bg-[#1A3C40] text-white'}
				/>

				{currentPage >= maxJumperPages && (
					<JumperPreviousPage onClick={() => goToPage(currentPage - maxJumperPages)} />
				)}

				{Array.from({ length: endPage - startPage + 1 }, (_, i) => {
					const page = startPage + i;
					return (
						<GoToPage
							key={page}
							page={page}
							onClick={() => goToPage(page)}
							className={page === currentPage && 'bg-[#1A3C40] text-white'}
						/>
					);
				})}

				{currentPage <= totalPages - maxJumperPages && (
					<JumperNextPage onClick={() => goToPage(currentPage + maxJumperPages)} />
				)}

				<GoToPage
					page={totalPages}
					onClick={() => goToPage(totalPages)}
					className={totalPages === currentPage && 'bg-[#1A3C40] text-white'}
				/>
			</div>

			<NextPage onClick={nextPage} disabled={currentPage === totalPages} />
		</nav>
	) : null;
}

const PreviousPage = ({ onClick, disabled }) => {
	return (
		<button
			type="button"
			className="jusify-center inline-flex min-h-[38px] min-w-[38px] items-center gap-x-2 rounded-lg px-2.5 py-2 text-sm text-[#1A3C40] disabled:pointer-events-none disabled:opacity-50"
			onClick={onClick}
			disabled={disabled}>
			<ChevronLeftIcon className="h-3.5 w-3.5 flex-shrink-0" />
			<span aria-hidden="true" className="sr-only">
				Previous
			</span>
		</button>
	);
};

const JumperPreviousPage = ({ onClick }) => {
	return (
		<div className="hs-tooltip inline-block">
			<button
				type="button"
				className="hs-tooltip-toggle group flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg p-2 text-sm text-[#1A3C40] focus:outline-none disabled:pointer-events-none disabled:opacity-50"
				onClick={onClick}>
				<span className="text-xs group-hover:hidden">•••</span>
				<ChevronDoubleLeftIcon className="hidden h-4 w-4 flex-shrink-0 group-hover:block" />
				<span className="hs-tooltip-content invisible absolute z-10 inline-block rounded bg-gray-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity hs-tooltip-shown:visible hs-tooltip-shown:opacity-100">
					Previous 5 pages
				</span>
			</button>
		</div>
	);
};

const GoToPage = ({ page, onClick, className }) => {
	return (
		<button
			type="button"
			className={cn(
				'flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg px-3 py-2 text-sm text-[#1A3C40] disabled:pointer-events-none disabled:opacity-50',
				className
			)}
			onClick={onClick}>
			{page}
		</button>
	);
};

const JumperNextPage = ({ onClick }) => {
	return (
		<div className="hs-tooltip inline-block">
			<button
				type="button"
				className="hs-tooltip-toggle group flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg p-2 text-sm text-[#1A3C40] disabled:pointer-events-none disabled:opacity-50"
				onClick={onClick}>
				<span className="text-xs group-hover:hidden">•••</span>
				<ChevronDoubleRightIcon className="hidden h-4 w-4 flex-shrink-0 group-hover:block" />
				<span
					className="hs-tooltip-content invisible absolute z-10 inline-block rounded bg-gray-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity hs-tooltip-shown:visible hs-tooltip-shown:opacity-100"
					role="tooltip">
					Next 5 pages
				</span>
			</button>
		</div>
	);
};

const NextPage = ({ onClick, disabled }) => {
	return (
		<button
			type="button"
			className="jusify-center inline-flex min-h-[38px] min-w-[38px] items-center gap-x-2 rounded-lg px-2.5 py-2 text-sm text-[#1A3C40] disabled:pointer-events-none disabled:opacity-50"
			onClick={onClick}
			disabled={disabled}>
			<span aria-hidden="true" className="sr-only">
				Next
			</span>
			<ChevronRightIcon className="h-3.5 w-3.5 flex-shrink-0" />
		</button>
	);
};
