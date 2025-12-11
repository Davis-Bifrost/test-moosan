import { useState, useEffect } from 'react';

/**
 * Custom hook to manage the quantity of a product variant.
 *
 * @param {Object} selectedVariant - The currently selected product variant.
 * @return {Object} An object containing the current quantity, and handlers for increasing, decreasing, and directly changing the quantity.
 */
export function useQuantity(selectedVariant) {
	const [quantity, setQuantity] = useState(1);

	useEffect(() => {
		if (selectedVariant) {
			setQuantity(1);
		}
	}, [selectedVariant]);

	const handleDecreaseQuantity = () => {
		setQuantity((prevQuantity) => Math.max(prevQuantity - 1, 1));
	};

	const handleIncreaseQuantity = () => {
		if (selectedVariant) {
			setQuantity((prevQuantity) => Math.min(prevQuantity + 1, selectedVariant.quantity));
		}
	};

	const handleQuantityChange = (e) => {
		const inputQuantity = e.target.value;
		const numericQuantity = Math.floor(Number(inputQuantity));

		if (isNaN(numericQuantity)) {
			setQuantity(1);
			return;
		}

		if (selectedVariant) {
			setQuantity(Math.max(1, Math.min(numericQuantity, selectedVariant.quantity)));
		} else {
			setQuantity(1);
		}
	};

	return { quantity, handleDecreaseQuantity, handleIncreaseQuantity, handleQuantityChange };
}
