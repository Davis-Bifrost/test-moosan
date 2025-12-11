import { getRequestConfig } from 'next-intl/server';

import { routing } from './routing';

// Next-Intl request configuration
export default getRequestConfig(async ({ requestLocale }) => {
	// This typically corresponds to the `[locale]` segment
	let locale = await requestLocale;

	// Ensure that a valid locale is used
	if (!locale || !routing.locales.includes(locale)) {
		locale = routing.defaultLocale;
	}

	return {
		locale,
		messages: (await import(`../_i18n/locales/${locale}.json`)).default,
		timeZone: 'Asia/Shanghai',
	};
});

// export const getCountryLocales = (countryCode) =>
// 	countries
// 		.find((country) => country.cca2.toLowerCase() === countryCode.toLocaleLowerCase())
// 		?.locales.map((locale) => locale.code) ?? [];

// export const getCountryData = (countryCode) =>
// 	countries.find((country) => country.cca2.toLowerCase() === countryCode.toLocaleLowerCase());
