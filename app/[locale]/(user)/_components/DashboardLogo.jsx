import Image from 'next/image';
import React, { JSX } from 'react';

import MoosanLogo from '@/public/icons/moosan.png';

/**
 * Renders the dashboard logo.
 * @returns {JSX.Element} The rendered dashboard logo.
 */
export default function DashboardLogo() {
	return (
		<div className="relative aspect-video w-28">
			<Image
				src={MoosanLogo}
				alt={'Moosan Logo'}
				width={200}
				height={140}
				// fill={true}
				// loading="lazy"
				priority={true}
				// placeholder="blur"
				draggable={false}
			/>
		</div>
	);
}
