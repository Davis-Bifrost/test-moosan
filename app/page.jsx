import { getLocale } from 'next-intl/server';

import { redirect } from '@/app/_i18n/routing';

/**
 * Renders the root page and redirects to '/'.
 */
export default async function RootPage() {
	const locale = await getLocale();

	redirect({ href: '/', locale });
}
