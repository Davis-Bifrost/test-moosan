'use client';

import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import React, { useRef, useEffect, useState } from 'react';

gsap.registerPlugin(Draggable);

// interface PackingTopProps {
//   onOpen: () => void; // Callback when the top is fully dragged off
// }

const PackingTop = ({ onOpen }) => {
	const topFlapRef = useRef();

	useEffect(() => {
		if (topFlapRef.current) {
			// Make the flap draggable
			Draggable.create(topFlapRef.current, {
				type: 'x',
				bounds: { minX: 0, maxX: 110 },
				inertia: true,
				onDrag: function () {
					const progress = this.x / 110;
					gsap.to(topFlapRef.current, {
						rotationZ: 65 * progress,
						y: -40 * progress,
						ease: 'power2.out',
					});
				},
				onDragEnd: function () {
					const progress = this.x / 110;
					if (this.x > 70) {
						// Detach and animate the flap away
						gsap.to(topFlapRef.current, {
							x: 200,
							rotationZ: 90,
							y: -50,
							opacity: 0,
							duration: 0.5,
							ease: 'power2.inOut',
							onComplete: onOpen, // Notify the parent when fully opened
						});
					} else {
						// Reset position if drag is incomplete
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
		}
	}, [onOpen]);

	return (
		<div
			ref={topFlapRef}
			className="absolute inset-x-0 top-0 z-50 h-16 cursor-grab rounded-t-lg bg-gradient-to-br from-blue-600 to-purple-600 active:cursor-grabbing"
			style={{
				// backgroundImage: "url('/images/main/games/card-bg.webp')", // Texture for packing body
				backgroundImage: "url('/images/main/games/game card_packaging.png')",
				backgroundSize: 'cover',
				backgroundRepeat: 'no-repeat',
				backgroundPosition: 'top',
			}}>
			{/* Dotted line indicator at the bottom */}
			<div className="absolute inset-x-0 bottom-0 h-0.5 border-t-2 border-dashed border-red-500" />
			{/* Handle area */}
			<div className="absolute inset-x-1/2 top-1/2 h-2 w-12 -translate-x-1/2 -translate-y-1/2 rounded bg-white/70" />
		</div>
	);
};

export default PackingTop;
