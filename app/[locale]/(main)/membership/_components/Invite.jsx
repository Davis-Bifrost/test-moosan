import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * Renders the MembershipInvite component.
 * @returns {JSX.Element} - The rendered component.
 */
export default async function MembershipInvite() {
	const t = await getTranslations('MainMembershipPage');

	return (
		<section
			className="relative mx-auto h-[75vh] max-w-screen-4xl bg-neutral-200 bg-cover bg-center bg-no-repeat"
			style={{
				backgroundImage:
					"linear-gradient(to bottom, rgb(0, 0, 0, 0.25) 0%, rgb(0, 0, 0, 1) 100%), url('/images/main/membership/invite-bg.webp')",
			}}>
			<div className="container relative mx-auto h-full w-full">
				<div className="absolute bottom-32 px-10">
					<div className="grid grid-flow-row grid-cols-1 gap-20 lg:grid-cols-2">
						<div className="relative text-[#00F3A0]">
							<h2 className="text-5xl font-bold">{t('invitation.title')}</h2>

							<h3 className="mt-5 text-xl">{t('invitation.description')}</h3>
						</div>

						<div className="relative flex items-end justify-end">
							<LinkButton href={'/signup'} title={t('invitation.button')} />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/**
 * A link button.
 * @param {string} href - Link href.
 * @param {string} title - Link title.
 * @returns {JSX.Element} - A link button.
 */
const LinkButton = ({ href, title }) => {
	return (
		<Link href={href}>
			<div className="group/link mt-2 flex w-fit items-center space-x-3 bg-[#00F3A0] px-8 py-3 font-medium text-black transition duration-300 hover:bg-[#005C5B] hover:text-white">
				<span>{title}</span>
				<ArrowRight
					size={20}
					className="text-black transition duration-300 group-hover/link:translate-x-2 group-hover/link:text-white"
				/>
			</div>
		</Link>
	);
};
