import React from 'react';

import CardDrawAnimation from './_components/cardDrawAnimation';
import CardPack2 from './_components/CardPack2';
import CardPackOpening from './_components/CardPackOpening';

/**
 *
 *
 * @export
 * @returns {*}
 */
export default function game() {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-24">
			{/* <h1 className="mb-8 text-4xl font-bold">Card Pack Opening</h1> */}
			<CardPackOpening />
			{/* <CardPack2 /> */}
			{/* <CardDrawAnimation /> */}
		</main>
	);
}
