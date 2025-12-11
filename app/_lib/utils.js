import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import countriesData from '@/app/_data/countries.json';
import { locales } from '@/app/_i18n/routing';
import { allowedImageTypes } from '@/app/_lib/constants/common';

const IS_SERVER = typeof window === 'undefined';

/**
 * Merges and applies Tailwind CSS classes.
 * @param {...string} args - The classes to be merged and applied.
 * @returns {string} - The merged and applied classes.
 */
function cn(...args) {
	return twMerge(clsx(args));
}

/**
 * Get the URL based on the provided path.
 * @param {string} path - The path to be appended to the base URL.
 * @returns {string} - The complete URL.
 */
function getURL(path) {
	const baseURL = IS_SERVER ? process.env.NEXT_PUBLIC_SITE_URL : window.location.origin;
	return new URL(path, baseURL).toString();
}

/**
 * Extracts the locale from the provided pathname.
 * @param {string} pathname - The pathname to extract the locale from.
 * @returns {string|null} - The extracted locale or null if not found.
 */
function extractLocale(pathname) {
	const pathParts = pathname.split('/');
	return locales.includes(pathParts[1]) ? pathParts[1] : null;
}

/**
 * Extracts the pathname without the locale from the provided pathname.
 * @param {string} pathname - The pathname to extract the locale from.
 * @param {number} [start] - The index to start slicing the path parts from.
 * @returns {string} - The extracted pathname without the locale.
 */
function extractPathnameWithoutLocale(pathname, start = 2) {
	const pathParts = pathname.split('/');
	return `/${locales.includes(pathParts[1]) ? pathParts.slice(start).join('/') : pathname}`;
}

/**
 * Removes the locale from the provided path.
 * @param {string} path - The path from which to remove the locale.
 * @returns {string} - The path without the locale.
 */
function removeLocaleFromPath(path) {
	const pathSegments = path.split('/');

	if (locales.includes(pathSegments[1])) {
		pathSegments.splice(1, 1);
	}

	const newPath = pathSegments.join('/');

	return newPath || '/';
}

/**
 * Validates the image file.
 * @param {File} file - The image file to be validated.
 * @returns {File} - The validated image file.
 * @throws {Error} - If the file type is invalid or the file size exceeds the maximum allowed size.
 */
function validateImageFile(file) {
	const maxFileSize = 1 * 1024 * 1024; // 1 MB in bytes

	try {
		if (!file) return false;
		if (!allowedImageTypes.includes(file.type)) throw new Error('FILE.INVALID_FILE_TYPE');
		if (file.size > maxFileSize) throw new Error('FILE.INVALID_FILE_SIZE');
		return file;
	} catch (error) {
		throw error;
	}
}

/**
 * Get the country detail based on the provided locale.
 * @param {string} locale - The locale to get the country details for.
 * @returns {object|null} - The country details or null if not found.
 */
function getCountryDetailByLocale(locale) {
	const country = countriesData.find((country) => country.locales.some((l) => l.code === locale));
	return country;
}

/**
 * Get the country details based on the provided country code (cca2).
 * @param {string} cca2 - The country code to get the details for.
 * @returns {object|null} - The country details or null if not found.
 */
function getCountryDetails(cca2) {
	const userCca2 = cca2.toUpperCase();
	const result = countriesData.find((item) => item.cca2 === userCca2 && item.status === 'ACTIVE');

	if (result) {
		const { ...country } = result;
		return country;
	}

	return null;
}

/**
 * Get the currency symbols for all countries.
 * @returns {object} - An object mapping currency codes to their symbols.
 */
function getCurrencySymbol() {
	const result = countriesData.reduce((acc, country) => {
		acc[country.currency.code] = country.currency.symbol;
		return acc;
	}, {});

	return result;
}

/**
 * Masking user phone number
 * @param {number} number - Masking user phone number
 * @returns {string} - The Masked phone number
 */
function maskNumber(number) {
	const str = number.toString();
	return '*'.repeat(str.length - 3) + str.slice(-3);
}

export {
	cn,
	getURL,
	extractLocale,
	extractPathnameWithoutLocale,
	removeLocaleFromPath,
	validateImageFile,
	getCountryDetailByLocale,
	getCountryDetails,
	getCurrencySymbol,
	maskNumber,
};
