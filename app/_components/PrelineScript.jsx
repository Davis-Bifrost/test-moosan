'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * `PrelineScript` is a React component that is responsible for dynamically loading the Preline script
 * whenever the pathname changes. This is typically used in Next.js applications where client-side
 * navigation can prevent scripts from being loaded on each page navigation. The component uses the
 * `usePathname` hook from Next.js to react to changes in the pathname and then loads the Preline script
 * using a dynamic import. Once the script is loaded, it automatically initializes Preline functionalities
 * by calling `autoInit` on `window.HSStaticMethods`. This component does not render any visual content
 * and returns null.
 *
 * @return {null} This component does not render anything.
 */
export default function PrelineScript() {
	const path = usePathname();

	useEffect(() => {
		const loadPreline = async () => {
			await import('preline/preline');
			if (window.HSStaticMethods) window.HSStaticMethods.autoInit();
		};
		loadPreline();
	}, [path]);

	return null;
}
