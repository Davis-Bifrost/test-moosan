import React from 'react';

import ClientProtectedPage from '@/app/[locale]/(authentication)/_components/Protected/client';
import NavigationBar from '@/app/[locale]/(user)/_components/NavigationBar';
import TopBar from '@/app/[locale]/(user)/_components/TopBar';

/**
 * Dashboard layout component.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The child components.
 * @returns {React.ReactNode} The rendered component.
 */
export default async function DashboardLayout({ children }) {
	return (
		<ClientProtectedPage>
			<main>
				<div className="relative mx-auto max-w-screen-4xl">
					<div className="xl:flex">
						<div className="w-full xl:w-2/12">
							<NavigationBar />
						</div>

						<div className="w-full xl:w-10/12">
							<div className="relative h-full min-h-screen w-full bg-[#E0EAEA]">
								<TopBar />

								<div className="relative px-5 pb-10 xl:px-10 xl:pt-28">
									{children}
								</div>
							</div>
						</div>
					</div>
				</div>
			</main>
		</ClientProtectedPage>
	);
}
