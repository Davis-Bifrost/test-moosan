'use client';

import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import Image from 'next/image';
import React, { useRef, useEffect, useState } from 'react';

gsap.registerPlugin(Draggable);

/**
 *
 * @param root0
 * @param root0.cards
 */
export default function CardPack2({ cards = [] }) {
	const packRef = useRef(null);
	const topFlapRef = useRef(null);
	const sparkleContainerRef = useRef(null);

	// We'll store a ref for each card to animate them
	const cardRefs = useRef([]);
	const [isOpened, setIsOpened] = useState(false);

	// 1. Initially hide each card
	useEffect(() => {
		cards.forEach((_, i) => {
			gsap.set(cardRefs.current[i], { scale: 0.9, opacity: 0 });
		});
	}, [cards]);

	// 2. Once opened, run sparkles & animate cards
	useEffect(() => {
		if (isOpened) {
			createSparkles();
			// Animate the revealed cards in a slight fan
			gsap.to(cardRefs.current, {
				scale: 1.1,
				opacity: 1,
				duration: 0.8,
				ease: 'back.out(1.7)',
				stagger: 0.2, // each card animates in sequence
			});
		}
	}, [isOpened]);

	// 3. Draggable flap logic
	useEffect(() => {
		if (!topFlapRef.current) return;
		Draggable.create(topFlapRef.current, {
			type: 'x',
			bounds: { minX: 0, maxX: 110 },
			inertia: true,
			onDrag() {
				const progress = this.x / 110;
				gsap.to(topFlapRef.current, {
					rotationZ: 65 * progress,
					y: -40 * progress,
					ease: 'power2.out',
				});
			},
			onDragEnd() {
				if (this.x > 70) {
					// Animate flap away
					gsap.to(topFlapRef.current, {
						x: 200,
						rotationZ: 90,
						y: -50,
						opacity: 0,
						duration: 0.5,
						ease: 'power2.inOut',
						onComplete: handleOpen,
					});
				} else {
					// If drag not far enough, reset
					gsap.to(topFlapRef.current, {
						x: 0,
						y: 0,
						rotationZ: 0,
						duration: 0.5,
						ease: 'elastic.out(1, 0.5)',
					});
				}
			},
		});
	}, []);

	const handleOpen = () => {
		// Slide pack down & fade out
		gsap.to(packRef.current, {
			y: 100,
			opacity: 0,
			duration: 0.8,
			ease: 'power2.out',
			onComplete: () => {
				setIsOpened(true);

				// 1) Hide or remove the pack from the DOM so it no longer affects layout
				if (packRef.current) {
					packRef.current.style.display = 'none';
					// or packRef.current.remove();
				}
			},
		});
	};

	// 4. Sparkle effect
	const createSparkles = () => {
		const sparkleCount = 40;
		for (let i = 0; i < sparkleCount; i++) {
			const sparkle = document.createElement('img');
			sparkle.src = '/images/main/games/Yellow Shine Spark StarPNG.png';
			sparkle.style.position = 'absolute';
			sparkle.style.pointerEvents = 'none';

			sparkle.style.width = `${Math.random() * 30 + 10}px`; // random size
			const randomX = Math.random() * 100;
			const randomY = Math.random() * 100;
			sparkle.style.left = `${randomX}%`;
			sparkle.style.top = `${randomY}%`;

			sparkleContainerRef.current.appendChild(sparkle);

			gsap.fromTo(
				sparkle,
				{ scale: 0, opacity: 0 },
				{
					scale: 1.5,
					opacity: 1,
					duration: Math.random() * 1 + 0.5,
					yoyo: true,
					repeat: 1,
					ease: 'power1.inOut',
					delay: Math.random() * 1,
					onComplete: () => sparkle.remove(),
				}
			);
		}
	};

	return (
		<>
			<div className="relative mx-auto aspect-[7/10] w-full overflow-hidden">
				{/* Top Flap */}
				{!isOpened && (
					<div
						ref={topFlapRef}
						className="relative z-50 mx-auto aspect-[5/1] w-full max-w-[20rem] cursor-grab"
						style={{
							backgroundImage: "url('/images/main/games/game card_packaging.png')",
							backgroundSize: 'cover',
							backgroundRepeat: 'no-repeat',
							// backgroundPosition: 'top',
							backgroundPosition: '0px 25px',
						}}>
						{/* Optional Dashed Line */}
						<div className="absolute inset-x-0 bottom-0 h-[2px] border-t-2 border-dashed border-red-500" />
					</div>
				)}
				{/* Pack Body */}
				<div
					ref={packRef}
					className="relative mx-auto aspect-[7/10] w-full max-w-[20rem] overflow-hidden rounded-b-lg"
					style={{
						backgroundImage: "url('/images/main/games/game card_packaging.png')",
						backgroundSize: 'cover',
						backgroundRepeat: 'no-repeat',
						backgroundPosition: '0px -40px',
					}}>
					{/* <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" /> */}
				</div>
				{/* Sparkle Container */}{' '}
				<div
					ref={sparkleContainerRef}
					className="pointer-events-none absolute inset-0 z-20"
				/>
				{/* Fan the Cards in the Center */}{' '}
				<div className="absolute inset-0 z-10 flex items-center justify-center">
					{' '}
					{cards.map((card, index) => {
						// Example: for 5 cards => angles might be -20, -10, 0, 10, 20
						const angle = (index - (cards.length - 1) / 2) * 10;
						const imageSrc = `/images/main/games/${card.image}`;

						return (
							<div
								key={card.gameCardId + index}
								ref={(el) => (cardRefs.current[index] = el)}
								className="absolute aspect-[2/3] w-[50%] max-w-[16rem] md:w-[90%]"
								style={{
									// Place each card in the center
									left: '50%',
									top: '40%',
									transform: `translate(-50%, -50%) rotate(${angle}deg)`,
									transformOrigin: 'bottom center',
								}}>
								<Image
									src={imageSrc}
									alt={card.name.en || 'card'}
									fill
									sizes="(max-width: 768px) 100vw"
									className="rounded-xl object-cover shadow-md"
								/>
							</div>
						);
					})}
				</div>
			</div>
		</>
	);
}
