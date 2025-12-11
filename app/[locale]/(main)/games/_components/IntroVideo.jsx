import React from 'react';

/**
 * Renders the game intro video.
 * @return {JSX.Element} The rendered game intro video component.
 */
export default function GameIntroVideo() {
	return (
		<section className="h-[50vh] w-full lg:h-[75vh] xl:h-screen">
			<video autoPlay loop muted className="h-full w-full object-cover">
				<source src="/videos/game.mp4" type="video/mp4" />
			</video>
		</section>
	);
}
