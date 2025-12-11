import { useState, useCallback } from 'react';

/**
 * Custom hook for pagination.
 * @param {number} initialLimit - The initial limit for pagination.
 * @param {number} initialOffset - The initial offset for pagination.
 * @returns {object} - The pagination object.
 */
export default function usePagination(initialLimit = 5, initialOffset = 0) {
	const [limit] = useState(initialLimit);
	const [offset, setOffset] = useState(initialOffset);

	const nextPage = useCallback(() => {
		setOffset((prev) => prev + limit);
	}, [limit]);

	const previousPage = useCallback(() => {
		setOffset((prev) => Math.max(0, prev - limit));
	}, [limit]);

	const goToPage = useCallback(
		(page) => {
			setOffset(limit * (page - 1));
		},
		[limit]
	);

	return { limit, offset, nextPage, previousPage, goToPage };
}

/**
 * Custom hook for pagination.
 * @param {object} options - The pagination options.
 * @param {number} options.totalItems - The total number of items.
 * @param {number} [options.initialPage] - The initial page number.
 * @param {number} [options.itemsPerPage] - The number of items per page.
 * @returns {object} - The pagination object.
 */
export function usePagination2({ totalItems, initialPage = 1, itemsPerPage = 10 }) {
	const [currentPage, setCurrentPage] = useState(initialPage);
	const [totalPages, setTotalPages] = useState(Math.ceil(totalItems / itemsPerPage));

	useEffect(() => {
		setTotalPages(Math.ceil(totalItems / itemsPerPage));
	}, [totalItems, itemsPerPage]);

	const nextPage = useCallback(() => {
		setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
	}, [totalPages]);

	const prevPage = useCallback(() => {
		setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
	}, []);

	const goToPage = useCallback(
		(page) => {
			const pageNumber = Math.max(1, Math.min(page, totalPages));
			setCurrentPage(pageNumber);
		},
		[totalPages]
	);

	const skip = (currentPage - 1) * itemsPerPage;
	const take = itemsPerPage;

	return {
		currentPage,
		totalPages,
		skip,
		take,
		nextPage,
		prevPage,
		goToPage,
	};
}
