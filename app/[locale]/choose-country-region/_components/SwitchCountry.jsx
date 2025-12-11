'use client';
import React, { JSX } from 'react';
import { useSelector } from 'react-redux';

import countries from '@/app/_data/countries.json';
import { Link } from '@/app/_i18n/routing';

/**
 * Renders a list of Region.
 * @returns {JSX.Element} The rendered list of Region.
 */
export default function SwitchCountry() {
	const previousUrl = useSelector((state) => state.navigateSwitchRegion.previousUrl);

	return (
		<div className="my-8 grid grid-flow-row grid-cols-4 gap-8">
			{countries
				.filter((c) => c.region === 'asia_pacific')
				.map((country, index) => {
					return (
						<Link
							key={index}
							href={previousUrl || '/'}
							locale={country.locales.at(0).code}
							className="w-fit text-blue-500 hover:underline">
							{country.name.common}
						</Link>
					);
				})}
		</div>
	);
}
