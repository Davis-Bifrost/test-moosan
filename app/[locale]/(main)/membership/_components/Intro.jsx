import React, { JSX } from 'react';

/**
 * Renders the Membership Intro component.
 * @returns {JSX.Element} The rendered component.
 */
export default function MembershipIntro() {
	return (
		<section className="h-[50vh] w-full lg:h-[75vh] xl:h-[calc(100dvh-80px)]">
			<video autoPlay loop muted className="h-full w-full object-cover">
				<source src="/videos/membership.mp4" type="video/mp4" />
			</video>
		</section>
	);
}
