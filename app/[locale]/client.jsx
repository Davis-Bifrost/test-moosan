'use client';
import AOS from 'aos';
import { SessionProvider } from 'next-auth/react';
import React, { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';

import { makeStore } from '@/app/_redux/store';

import 'aos/dist/aos.css';

/**
 * Root client component.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The child components.
 * @returns {React.ReactNode} The rendered component.
 */
export default function RootClient({ children }) {
	const storeRef = useRef();
	if (!storeRef.current) {
		// Create the store instance the first time this renders
		storeRef.current = makeStore();
	}

	useEffect(() => {
		import('preline');
		AOS.init();
	}, []);

	return (
		<SessionProvider>
			<Provider store={storeRef.current}>{children}</Provider>
		</SessionProvider>
	);
}
