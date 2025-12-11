import { common, axiosHelper } from '@/app/_helpers/axiosHelper';

/**
 * Fetches the category data.
 * @returns {Promise<any>} The category data.
 */
async function fetchCategory() {
	try {
		const response = await axiosHelper(common).get('/products/categories/get-categories');
		return response.data;
	} catch (error) {
		throw error;
	}
}

/**
 * Fetches the category data by ID.
 * @param {string} id - The category ID.
 * @returns {Promise<any>} The category data.
 */
async function fetchCategoryById(id) {
	try {
		const response = await axiosHelper(common).get(`/products/get-products-by-category/${id}`);
		return response.data;
	} catch (error) {
		throw error;
	}
}

export { fetchCategory, fetchCategoryById };
