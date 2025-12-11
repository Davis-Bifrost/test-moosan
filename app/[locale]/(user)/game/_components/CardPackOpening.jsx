'use client';

import gsap from 'gsap';
import Image from 'next/image';
import React, { useRef, useEffect, useState } from 'react';

import PackingTop from './PackingTop';

/**
 *
 */
export default function CardPackOpening() {
	const packRef = useRef();
	const cardRef = useRef();
	const sparkleContainerRef = useRef();
	const [isOpened, setIsOpened] = useState(false);

	useEffect(() => {
		// Initial positioning of the card (hidden behind the pack)
		gsap.set(cardRef.current, { scale: 0.9, opacity: 0 });
	}, []);

	const createEffect = () => {
		// Create the GIF container
		const effect = document.createElement('img');
		effect.src = '/images/main/games/lexan-cool-effect_2.gif';
		effect.style.position = 'absolute';
		effect.style.zIndex = '100';
		effect.style.pointerEvents = 'none';
		effect.style.opacity = 0;

		// **Place the GIF near the bottom-center of the card**
		effect.style.width = '150vw';
		effect.style.height = 'auto';
		effect.style.left = '50%';
		effect.style.top = '60%'; // anchor at the bottom edge
		effect.style.transform = 'translate(-50%, -20%)';
		// ^ The -50% in X keeps it centered; adjust the Y translation to tweak how far
		//   above/below the bottom edge you want the GIF to appear.

		// Append to container
		sparkleContainerRef.current.appendChild(effect);

		// GSAP animation for the GIF fade-in / fade-out
		gsap.fromTo(
			effect,
			{ opacity: 0, scale: 0.5 },
			{
				opacity: 1,
				scale: 1.5,
				duration: 0.5,
				ease: 'power1.inOut',
				onComplete: () => {
					setTimeout(() => {
						gsap.to(effect, {
							opacity: 0,
							scale: 0.5,
							duration: 0.5,
							onComplete: () => effect.remove(),
						});
					}, 1500);
				},
			}
		);
	};

	const createSparkles = () => {
		const sparkleCount = 40; // Number of sparkles to create

		for (let i = 0; i < sparkleCount; i++) {
			const sparkle = document.createElement('img');
			sparkle.src = '/images/main/games/Yellow Shine Spark StarPNG.png'; // Replace with the actual path to your PNG sparkle image
			sparkle.style.position = 'absolute';
			sparkle.style.width = `${Math.random() * 30 + 10}px`; // Random size between 10px and 40px
			sparkle.style.height = 'auto';
			sparkle.style.pointerEvents = 'none';

			// Random initial position
			const randomX = Math.random() * 100; // Percentage of width
			const randomY = Math.random() * 100; // Percentage of height
			sparkle.style.left = `${randomX}%`;
			sparkle.style.top = `${randomY}%`;

			sparkleContainerRef.current.appendChild(sparkle);

			// GSAP animation for the sparkle
			gsap.fromTo(
				sparkle,
				{
					scale: 0,
					opacity: 0,
				},
				{
					scale: 1.5,
					opacity: 1,
					duration: Math.random() * 1 + 0.5, // Random duration between 0.5 and 1.5 seconds
					yoyo: true,
					repeat: 1,
					ease: 'power1.inOut',
					delay: Math.random() * 1, // Random delay between 0 and 1 second
					onComplete: () => {
						sparkle.remove(); // Remove sparkle after animation completes
					},
				}
			);
		}
	};

	const handleOpen = () => {
		// Move the pack and reveal the card
		gsap.to(packRef.current, {
			y: 200, // Move the pack down
			opacity: 0,
			duration: 0.8,
			ease: 'power2.out',
		});
		gsap.to(cardRef.current, {
			scale: 1.1,
			opacity: 1,
			duration: 0.8,
			ease: 'back.out(1.7)',
			onComplete: () => {
				setIsOpened(true); // Mark as opened
				// createEffect(); // Trigger the GIF animation
				createSparkles(); // Trigger the sparkles
			},
		});
	};

	const characterImageSrc = `/images/main/games/character-cibazhu.webp`;
	const cardBackImageSrc = `/images/main/games/card-bg.webp`;

	return (
		<div className="relative mx-auto h-96 w-64">
			{/* Top Flap */}
			{!isOpened && <PackingTop onOpen={handleOpen} />}

			{/* Pack */}
			<div
				ref={packRef}
				className="absolute inset-x-0 top-16 z-20 h-[calc(100%-0rem)] overflow-hidden rounded-b-lg bg-gradient-to-br from-green-500 to-green-500"
				style={{
					backgroundImage: "url('/images/main/games/game card_packaging.png')", // Texture for packing body
					backgroundSize: 'cover',
					backgroundRepeat: 'no-repeat',
					backgroundPosition: '0px -60px',
				}}>
				<div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
			</div>

			{/* Sparkles / Effect Container */}
			<div
				ref={sparkleContainerRef}
				className="pointer-events-none absolute inset-0 z-50"></div>

			{/* Card */}
			<div
				ref={cardRef}
				className="absolute inset-4 z-20 flex items-center justify-center rounded-md shadow-inner">
				{isOpened ? (
					<Image
						src={characterImageSrc}
						alt={`character`}
						priority={true}
						fill={true}
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						className="rounded-xl object-cover shadow-xl shadow-gray-500"
					/>
				) : (
					<Image
						src={cardBackImageSrc}
						alt={`card backside`}
						priority={true}
						fill={true}
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						className="rounded-xl object-cover shadow-md"
					/>
				)}
			</div>
		</div>
	);
}
