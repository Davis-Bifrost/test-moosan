import { fetchCategory, fetchCategoryById } from '../dataSources/productDataSource';

import { ExceptionError } from '@/app/_lib/utils/exceptions';

/**
 * Get the category.
 * @returns {Promise<any>} The category data.
 */
async function getCategory() {
	try {
		const result = await fetchCategory();
		return result.data;
	} catch (error) {
		throw new ExceptionError(error);
	}
}

/**
 * Get the category by ID.
 * @param {string} id - The ID of the category.
 * @returns {Promise<any>} The category data.
 */
async function getCategoryById(id) {
	try {
		const result = await fetchCategoryById(id);
		return result.data;
	} catch (error) {
		throw new ExceptionError(error);
	}
}

export { getCategory, getCategoryById };
