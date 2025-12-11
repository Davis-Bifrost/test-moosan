import Image from 'next/image';
import React, { JSX, useMemo, useEffect, useState } from 'react';
import { debounce } from 'throttle-debounce';

/**
 * Renders a cart item with details like name, price, quantity, and options for quantity control and deletion.
 * @param {object} props - The props object.
 * @param {object} props.item - The cart item object containing details such as product, productVariant, and quantity.
 * @param {string} props.locale - The locale string used for displaying localized content.
 * @param {boolean} props.isMember - Indicates whether the user is a member to apply member pricing.
 * @param {boolean} props.showQuantityControl - Determines whether the quantity control component is displayed.
 * @param {Function} props.handleQuantityChange - Callback function to handle changes in the item quantity.
 * @param {Function} props.handleShowModal - Callback function to display the modal (e.g., for confirming item deletion).
 * @param {Function} props.handleSelectItem - Callback function triggered when selecting or deselecting the item.
 * @param {Function} props.t - Translation function for internationalization.
 * @returns {JSX.Element} The cart item component displaying product details, price, quantity controls, and actions.
 */
const CartItem = ({
	item,
	locale,

	isMember,
	showQuantityControl,
	handleQuantityChange,
	handleShowModal,

	handleSelectItem,
	t,
}) => {
	const [startX, setStartX] = useState(0); // Track starting X position
	const [translateX, setTranslateX] = useState(0); // Current swipe distance
	const [dragging, setDragging] = useState(false); // Whether item is swiped enough to show delete

	const product = item.product;
	const productVariant = item.productVariant;
	const images = productVariant?.images?.length ? productVariant.images : product.images;
	const productName = product?.name?.[locale];
	const quantity = item.quantity;
	const displayPrices =
		!productVariant || Object.keys(productVariant).length === 0
			? product.display
			: productVariant?.display;
	const unitPrice = isMember
		? displayPrices.unitPrice.memberPrice
		: displayPrices.unitPrice.nonMemberPrice;
	const subtotal = isMember
		? displayPrices.totalPrice.memberPrice
		: displayPrices.totalPrice.nonMemberPrice;
	const symbol = displayPrices.unitPrice.symbol;
	// Handle touch start
	const handleTouchStart = (e) => {
		setStartX(e.touches[0].clientX); // Store the initial touch position
		setDragging(true); // Set dragging to true
	};

	// Handle touch move
	const handleTouchMove = (e) => {
		if (!dragging) return; // Prevent movement if not dragging

		const currentX = e.touches[0].clientX;
		const deltaX = currentX - startX;

		// Allow swiping left but prevent dragging too far right
		if (deltaX < 0 || translateX + deltaX <= 0) {
			setTranslateX(Math.max(deltaX, -100)); // Restrict drag to -100px
		}
	};

	// Handle touch end
	const handleTouchEnd = () => {
		setDragging(false); // Dragging ends

		// Decide the final position based on swipe distance
		if (translateX < -50) {
			// Snap to reveal delete button if swiped more than 50px
			setTranslateX(-100);
		} else {
			// Snap back to the original position
			setTranslateX(0);
		}
	};
	return (
		<div className="relative w-full overflow-hidden">
			{/* BACKGROUND LAYER: pinned to the right (hidden behind the item unless swiped) */}
			<div className="absolute inset-0 flex justify-end">
				<div className="flex w-20 items-center justify-center bg-red-500 text-white">
					<button onClick={() => handleShowModal(item.cartItemId)}>
						{t(`cart.cart_button_Delete`)}
					</button>
				</div>
			</div>
			<div
				className="relative flex flex-col items-start justify-between overflow-hidden border-b border-gray-200 bg-white py-4 sm:flex-row sm:items-center"
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
				onTouchEnd={handleTouchEnd}
				style={{
					transform: `translateX(${translateX}px)`,
					transition: dragging ? 'none' : '0.2s ease-in-out',
				}}>
				<div className="flex w-full items-center space-x-4 sm:hidden">
					<input
						type="checkbox"
						className="h-5 w-5"
						checked={item.isSelected}
						onChange={() => handleSelectItem(item.cartItemId)}
					/>
					<Image
						src={`/images/mall/${images[0] || 'placeholder.png'}`}
						alt={productName}
						width={50}
						height={50}
						className="h-auto w-12 rounded-lg object-cover"
						loading="lazy"
					/>
					<div className="flex w-full flex-col justify-start">
						<div className="text-base font-bold text-[#1A3C40] sm:text-lg">
							{productName}
						</div>
						<div className="mt-2 text-sm text-[#84818A]">
							{getAttributes(productVariant, locale)}
						</div>
						<div className="mt-2 flex w-full items-center justify-between">
							<span className="text-base font-semibold text-[#1A3C40]">
								{`${symbol}`}
								{`${unitPrice}`}
							</span>
							{showQuantityControl && (
								<QuantityControl
									quantity={quantity}
									item={item}
									productVariant={productVariant}
									product={product}
									handleQuantityChange={handleQuantityChange}
									handleShowModal={handleShowModal}
								/>
							)}
						</div>
					</div>
				</div>

				<div className="hidden w-full items-center sm:flex sm:w-2/6">
					<input
						type="checkbox"
						className="m-4 h-5 w-5"
						checked={item.isSelected}
						onChange={() => handleSelectItem(item.cartItemId)}
					/>
					<Image
						src={`/images/mall/${images[0] || 'placeholder.png'}`}
						alt={productName}
						width={50}
						height={50}
						className="h-auto w-12 rounded-lg object-cover"
						loading="lazy"
					/>
					<div className="ml-4 text-lg font-bold text-[#1A3C40]">{productName}</div>
				</div>

				<div className="hidden w-full sm:block sm:w-1/6">
					<div className="items-center text-base font-semibold text-[#1A3C40]">
						{getAttributes(productVariant, locale)}
					</div>
				</div>

				<div className="hidden w-full text-center text-base font-semibold text-[#1A3C40] sm:block sm:w-1/12">
					{`${symbol}`}
					{`${unitPrice}`}
				</div>

				{showQuantityControl && (
					<div className="hidden w-full items-center justify-center text-center font-semibold text-[#1A3C40] sm:flex sm:w-1/12">
						<QuantityControl
							quantity={quantity}
							item={item}
							productVariant={productVariant}
							product={product}
							handleQuantityChange={handleQuantityChange}
							handleShowModal={handleShowModal}
						/>
					</div>
				)}

				<div className="hidden w-full text-center font-semibold text-[#417D7A] sm:block sm:w-1/12">
					{`${symbol}`}
					{`${subtotal}`}
				</div>

				<div className="hidden text-center sm:block sm:w-1/12">
					<button
						className="hover:text-gray-800"
						onClick={() => handleShowModal(item.cartItemId)}>
						{t(`cart.cart_button_Delete`)}
					</button>
				</div>
			</div>
		</div>
	);
};

// Helper function to get attributes as a formatted string
const getAttributes = (productVariant, locale) =>
	productVariant?.productVariantAttribute?.length
		? productVariant.productVariantAttribute
				.map((attr) => attr.attributeValue?.value?.[locale] || 'N/A')
				.join(' - ')
		: '';

// QuantityControl Component
const QuantityControl = ({
	quantity,
	item,
	productVariant,
	product,
	handleQuantityChange,
	handleShowModal,
}) => {
	const [inputValue, setInputValue] = useState(String(quantity));

	const maxQuantity = productVariant?.quantity || product?.quantity || 0;

	// Debounced version of your update function
	const debouncedUpdate = useMemo(
		() =>
			debounce(300, (cartItemId, newQuantity) => {
				handleQuantityChange(cartItemId, newQuantity);
			}),
		[handleQuantityChange]
	);

	useEffect(() => {
		setInputValue(String(quantity));
	}, [quantity]);

	const validateAndUpdate = () => {
		let numericValue = Number(inputValue);
		if (!numericValue) {
			numericValue = 1;
		}
		if (numericValue > maxQuantity) {
			numericValue = maxQuantity;
		}
		if (numericValue < 1) {
			numericValue = 1;
		}
		setInputValue(String(numericValue));
		debouncedUpdate(item.cartItemId, numericValue);
	};

	const onInputChange = (e) => {
		setInputValue(e.target.value); // Let them type; we'll validate on blur or Enter
	};

	// **KEY FILTER**: block any non-digit keys (except backspace, arrow keys, etc.)
	const onKeyDown = (e) => {
		// Allowed special keys
		const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter'];
		// If the key is not a digit AND not an allowed special key, prevent it.
		if (!/^\d$/.test(e.key) && !allowedKeys.includes(e.key)) {
			e.preventDefault();
			return;
		}

		// If user pressed Enter, validate immediately
		if (e.key === 'Enter') {
			validateAndUpdate();
			e.target.blur();
		}
	};

	// **PASTE FILTER**: if user pastes non-digit text, block it
	const onPaste = (e) => {
		const pastedText = e.clipboardData.getData('text');
		if (!/^\d+$/.test(pastedText)) {
			// Contains non-digit characters, so block the paste
			e.preventDefault();
		}
	};

	const onBlur = () => {
		validateAndUpdate();
	};

	const decrement = () => {
		const currentVal = Number(inputValue) || 1;
		if (currentVal === 1) {
			// If user tries to go below 1, show modal or do something else
			handleShowModal(item.cartItemId);
		} else {
			const newVal = currentVal - 1;
			setInputValue(String(newVal));
			debouncedUpdate(item.cartItemId, newVal);
		}
	};

	const increment = () => {
		const currentVal = Number(inputValue) || 1;
		if (currentVal < maxQuantity) {
			const newVal = currentVal + 1;
			setInputValue(String(newVal));
			debouncedUpdate(item.cartItemId, newVal);
		}
	};

	return (
		<div className="flex items-center">
			<button className="border px-2 py-1" onClick={decrement}>
				-
			</button>
			<input
				type="text"
				className="mx-2 w-14 border text-center text-[#417D7A]"
				value={inputValue}
				onChange={onInputChange}
				onKeyDown={onKeyDown}
				onPaste={onPaste}
				onBlur={onBlur}
			/>
			<button className="border px-2 py-1" onClick={increment}>
				+
			</button>
		</div>
	);
};

export default CartItem;
