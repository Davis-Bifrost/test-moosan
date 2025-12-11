import { setPreviousUrl } from '@/app/_redux/slices/NavigateSwitchRegionSlice';

export const navigateToSwitchRegion = (currentUrl, dispatch, router) => {
	const keywords = ['/en-my', '/zh-cn', '/zh-my'];
	const foundKeyword = keywords.find((keyword) => currentUrl.includes(keyword));

	if (!foundKeyword) {
		console.log('URL is not valid');
		return;
	}

	const trimmedUrl = currentUrl.split(foundKeyword)[1];

	// Dispatch to Redux store
	dispatch(setPreviousUrl(trimmedUrl));

	// Navigate to the region selection page
	router.push('/choose-country-region');
};
