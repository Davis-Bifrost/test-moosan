import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';

import countriesData from '@/app/_data/countries.json';

const countries = countriesData;

// All supported languages
export const locales = countries.flatMap((country) => country.locales.map((locale) => locale.code));

// All supported countries
export const countryCodes = countries.map((country) => country.cca2.toLowerCase());

// Default language
export const defaultLocale = 'zh-cn';

// Default country
export const defaultCountry = 'cn';

export const routing = defineRouting({
	// A list of all locales that are supported
	locales,

	// Used when no locale matches
	defaultLocale,
});

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
