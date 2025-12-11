'use client';
import { Globe } from 'lucide-react';
import React from 'react';
import { useDispatch } from 'react-redux';

import { useRouter } from '@/app/_i18n/routing';
import { navigateToSwitchRegion } from '@/app/_lib/utils/navigation';

const NavigateToRegionButton = () => {
	const dispatch = useDispatch();
	const router = useRouter();

	const handleNavigation = () => {
		const currentUrl = window.location.href;
		navigateToSwitchRegion(currentUrl, dispatch, router);
	};

	return (
		<div onClick={handleNavigation} className="block cursor-pointer rounded-full bg-white p-2">
			<Globe className="h-5 w-5 text-green-800" />
		</div>
	);
};

export default NavigateToRegionButton;
