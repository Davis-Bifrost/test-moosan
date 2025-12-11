'use client';

import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { Application, Container, Sprite } from 'pixi.js';
import React, { useCallback, useEffect, useState, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
//Frame Motion

// const CardDrawAnimation = () => {
// 	const variants = {
// 		hidden: { opacity: 0, scale: 0 },
// 		visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
// 	};

// 	return (
// 		<div className="card-container">
// 			{['Card 1', 'Card 2', 'Card 3'].map((card, index) => (
// 				<motion.div
// 					key={card}
// 					initial="hidden"
// 					animate="visible"
// 					whileHover={{ scale: 1.1 }}
// 					variants={variants}
// 					className="card">
// 					{card}
// 				</motion.div>
// 			))}
// 		</div>
// 	);
// };
// export default CardDrawAnimation;

// pixiJS
// const CardDrawAnimation = () => {
// 	const canvasRef = useRef(null);
// 	const width = 800;
// 	const height = 600;
// 	const init = useCallback(async () => {
// 		const canvas = canvasRef.current;
// 		const app = new Application();
// 		await app.init({ width, height, canvas, background: 'red' });
// 		return app;
// 	}, []);

// 	useEffect(() => {
// 		const app = init();
// 		return async () => (await app).stop();
// 	}, [init]);

// 	return <canvas ref={canvasRef} />;
// };

// export default CardDrawAnimation;

// Three JS
// const CardDrawAnimation = () => {
// 	const canvasRef = useRef(null);

// 	useEffect(() => {
// 		const canvas = canvasRef.current;

// 		// Initialize Scene, Camera, and Renderer
// 		const scene = new THREE.Scene();
// 		const camera = new THREE.PerspectiveCamera(
// 			75,
// 			window.innerWidth / window.innerHeight,
// 			0.1,
// 			1000
// 		);
// 		const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
// 		renderer.setSize(window.innerWidth, window.innerHeight);
// 		renderer.setPixelRatio(window.devicePixelRatio);

// 		// Add Lighting
// 		const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
// 		scene.add(ambientLight);

// 		const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
// 		directionalLight.position.set(10, 10, 10);
// 		scene.add(directionalLight);

// 		// Load Texture
// 		const textureLoader = new THREE.TextureLoader();
// 		const cardTexture = textureLoader.load('/images/main/games/game card_packaging.png'); // Replace with your texture path

// 		// Create Center Rectangle with Texture
// 		const rectangleGeometry = new THREE.PlaneGeometry(4, 6);
// 		const rectangleMaterial = new THREE.MeshStandardMaterial({
// 			map: cardTexture, // Apply texture
// 			roughness: 0.8,
// 			metalness: 0.2,
// 		});
// 		const rectangle = new THREE.Mesh(rectangleGeometry, rectangleMaterial);
// 		rectangle.position.set(0, 0, 0); // Center of the scene
// 		rectangle.scale.set(0, 0, 0); // Start with 0 scale (invisible)
// 		scene.add(rectangle);

// 		// Adjust Camera Position
// 		camera.position.z = 5;

// 		// Animation to Make Rectangle "Come Out"
// 		gsap.to(rectangle.scale, {
// 			x: 1,
// 			y: 1,
// 			z: 1,
// 			duration: 1.5,
// 			ease: 'elastic.out(1, 0.3)', // Elastic bounce effect
// 		});

// 		// Render Loop
// 		const animate = () => {
// 			requestAnimationFrame(animate);
// 			renderer.render(scene, camera);
// 		};

// 		// Start Animation
// 		animate();

// 		// Handle Window Resize
// 		const onWindowResize = () => {
// 			camera.aspect = window.innerWidth / window.innerHeight;
// 			camera.updateProjectionMatrix();
// 			renderer.setSize(window.innerWidth, window.innerHeight);
// 		};
// 		window.addEventListener('resize', onWindowResize);

// 		// Cleanup
// 		return () => {
// 			window.removeEventListener('resize', onWindowResize);
// 			renderer.dispose();
// 			scene.remove(rectangle);
// 		};
// 	}, []);

// 	return (
// 		<div className="threejs-container">
// 			<canvas ref={canvasRef} style={{ display: 'block', width: '100vw', height: '100vh' }} />
// 		</div>
// 	);
// };

// export default CardDrawAnimation;

//Three JS with Import gltf format
const CardDrawAnimation = () => {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;

		// Initialize Scene, Camera, and Renderer
		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(
			75,
			window.innerWidth / window.innerHeight,
			0.1,
			1000
		);
		const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
		renderer.setSize(window.innerWidth, window.innerHeight);
		renderer.setPixelRatio(window.devicePixelRatio);

		// Add OrbitControls
		const controls = new OrbitControls(camera, renderer.domElement);
		controls.enableDamping = true; // Smooth damping (inertia)
		controls.dampingFactor = 0.05;
		controls.screenSpacePanning = false; // Disable panning
		controls.maxDistance = 10; // Limit zoom-out distance
		controls.minDistance = 2; // Limit zoom-in distance

		// Add Lighting
		const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
		scene.add(ambientLight);

		const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
		directionalLight.position.set(10, 10, 10);
		scene.add(directionalLight);

		// Load GLTF Model
		const loader = new GLTFLoader();
		loader.load(
			// '/models/wood-crate/source/untitled/untitled.gltf', // Replace with your GLTF/GLB file path
			'/models/umbrellacard/scene.gltf', // Replace with your GLTF/GLB file path
			(gltf) => {
				const model = gltf.scene;
				model.scale.set(1, 1, 1); // Scale the model
				model.position.set(0, -1, 0); // Adjust position
				scene.add(model);
			},
			(xhr) => {
				console.log((xhr.loaded / xhr.total) * 100 + '% loaded');
			},
			(error) => {
				console.error('An error occurred while loading the model:', error);
			}
		);

		// Adjust Camera Position
		camera.position.z = 0;

		// Render Loop
		const animate = () => {
			requestAnimationFrame(animate);
			controls.update(); // Update camera controls
			renderer.render(scene, camera);
		};
		animate();

		// Handle Window Resize
		const onWindowResize = () => {
			camera.aspect = window.innerWidth / window.innerHeight;
			camera.updateProjectionMatrix();
			renderer.setSize(window.innerWidth, window.innerHeight);
		};
		window.addEventListener('resize', onWindowResize);

		// Cleanup
		return () => {
			window.removeEventListener('resize', onWindowResize);
			renderer.dispose();
			scene.clear();
		};
	}, []);

	return (
		<div className="threejs-container">
			<canvas ref={canvasRef} style={{ display: 'block', width: '100vw', height: '100vh' }} />
		</div>
	);
};
export default CardDrawAnimation;
