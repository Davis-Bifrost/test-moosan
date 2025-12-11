import { useState, useEffect } from 'react';

import { useAddCartItemMutation, useGetCartQuery } from '@/app/_redux/services/cartApi';

export const useAddToCart = (productId, selectedVariant, quantity, locale) => {
	const [showAddMessageModel, setShowAddMessageModel] = useState(false);
	const [addCartItem] = useAddCartItemMutation();
	const { refetch: refetchCart } = useGetCartQuery({ limit: 5, offset: 0, locale });

	const addToCart = async () => {
		if (!selectedVariant && !productId) return;
		try {
			await addCartItem({
				cartItem: {
					productId,
					productVariantId: selectedVariant?.productVariantId,
					quantity,
				},
				locale, // Pass the locale here
			}).unwrap();
			setShowAddMessageModel(true);
			refetchCart();
		} catch (error) {
			console.error('Failed to add item to cart:', error);
		}
	};

	useEffect(() => {
		if (showAddMessageModel) {
			const timer = setTimeout(() => setShowAddMessageModel(false), 1200);
			return () => clearTimeout(timer);
		}
	}, [showAddMessageModel]);

	return { showAddMessageModel, addToCart };
};
