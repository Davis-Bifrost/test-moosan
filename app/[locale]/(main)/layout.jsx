import React from 'react';

import Footer from '@/app/[locale]/(main)/_components/Footer';
import Header from '@/app/[locale]/(main)/_components/Header';
import { getAuthSession } from '@/app/_helpers/nextAuthHelper';

/**
 * HomeLayout component.
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - The children components.
 * @param {Object} props.params - The parameters.
 * @return {React.ReactNode} The rendered component.
 */
export default async function HomeLayout({ children }) {
	const session = await getAuthSession();

	return (
		<main>
			<Header session={session} />
			<div className="relative overflow-hidden whitespace-pre-line">{children}</div>
			<Footer />
		</main>
	);
}
