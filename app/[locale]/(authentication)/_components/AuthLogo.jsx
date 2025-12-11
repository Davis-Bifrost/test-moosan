import Image from 'next/image';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';
import MoosanLogo from '@/public/icons/moosan.png';

/**
 * Renders the authentication logo.
 * @returns {JSX.Element} The rendered authentication logo.
 */
export default function AuthLogo() {
	return (
		<Link href="/">
			<div className="relative aspect-[3/2] w-40">
				<Image
					src={MoosanLogo}
					alt={'moosan logo'}
					fill={true}
					// loading="lazy"
					// priority={true}
					// placeholder="blur"
					sizes="(max-width: 1280px) 100vw, 50vw"
					draggable={false}
				/>
			</div>
		</Link>
	);
}
