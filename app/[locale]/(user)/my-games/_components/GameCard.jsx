'use client';

import Image from 'next/image';
import React from 'react';

/**
 * A single game card component that uses <Image /> for optimization.
 * @param {string} imageUrl - The card’s image URL.
 */
export default function GameCard({ imageUrl }) {
	return (
		// Parent div must be "relative" when using `fill`.
		// Also, make sure the parent container has a defined size from the outside
		// (e.g., aspect ratio, fixed width/height, etc.)
		<div className="relative h-full w-full">
			<Image
				src={imageUrl}
				alt=""
				fill
				className="object-cover"
				sizes="(max-width: 768px) 100vw,
               (max-width: 1200px) 50vw,
               33vw"
				priority={true}
			/>
		</div>
	);
}
