import { useTranslations } from 'next-intl';
import React, { useState, useEffect } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { debounce } from 'throttle-debounce';

import CartItem from './CartItem';
import { Loading } from './ShoppingCart';

import {
	useDeleteCartItemMutation,
	useLazyGetCartQuery,
	useLazyGetCartTotalsQuery,
	useSelectAllCartItemsMutation,
	useUpdateCartItemMutation,
} from '@/app/_redux/services/cartApi';
/**
 *
 *
 * @export
 * @param {*} {
 * 	locale,
 * 	isMember,
 * 	handleShowModal,
 * 	updateCartTotals,
 * 	setTotalMemberPrice,
 * 	setTotalNonMemberPrice,
 * 	setSelectedTotal,
 * 	setHandleDeleteItemRef,
 * }
 * @returns {*}
 */
export default function ActiveItemsList({
	locale,
	isMember,
	handleShowModal,
	updateCartTotals,
	setTotalMemberPrice,
	setTotalNonMemberPrice,
	setSelectedTotal,
	setHandleDeleteItemRef,
	setSelectedCartItemIds,
}) {
	const t = useTranslations('MallPage');

	// useState
	const [cartItems, setCartItems] = useState([]);
	const [selectAll, setSelectAll] = useState(false);
	const [hasMore, setHasMore] = useState(true);
	const [offset, setOffset] = useState(0);
	const limit = 10;
	const [totalCount, setTotalCount] = useState(0);
	const [selectedItems, setSelectedItems] = useState({});

	// API
	const [triggerCart, { isLoading }] = useLazyGetCartQuery();
	const [deleteCartItem] = useDeleteCartItemMutation();
	const [updateCart] = useUpdateCartItemMutation();
	const [selectAllCartItems] = useSelectAllCartItemsMutation();
	const [triggerGetCartTotals] = useLazyGetCartTotalsQuery();

	// Function
	// Load initial cart items
	const loadInitialCartItems = async () => {
		let newOffset = 0;
		let allItems = [];
		let lastSelectedItemFetched = false;
		let totalCount = 0;

		// Fetch batches until the maxSelectedIndex is included
		while (!lastSelectedItemFetched) {
			const result = await triggerCart({ offset: newOffset, limit, locale });
			if (result.data) {
				const newItems = result.data.cartItems.map((item) => ({
					...item,
					isSelected: selectedItems[item.cartItemId] ?? item.isSelected,
				}));

				allItems = [...allItems, ...newItems];
				totalCount = result.data.totalCount; // Store totalCount from the response

				// Check if we've reached or passed the maxSelectedIndex
				const maxSelectedIndex = result.data.maxSelectedIndex;
				if (newOffset + limit > maxSelectedIndex) {
					lastSelectedItemFetched = true; // We've reached the batch containing the last selected item
				}

				newOffset += limit; // Increase the offset to fetch the next batch

				// Set hasMore to false if all items are fetched
				if (newOffset >= result.data.totalCount) {
					setHasMore(false);
					break;
				}
			} else {
				setHasMore(false);
				break;
			}
		}

		// Fetch cart totals after all items are loaded
		const totalsResult = await triggerGetCartTotals({ locale }).unwrap();
		setTotalMemberPrice(totalsResult?.totalMemberPrice);
		setTotalNonMemberPrice(totalsResult?.totalNonMemberPrice);
		setSelectedTotal(totalsResult?.selectedCount);

		// Set selected cart items IDs
		const selectedCartItemIds = allItems
			.filter((item) => item.isSelected) // Filter selected items
			.map((item) => item.cartItemId); // Map to IDs
		setSelectedCartItemIds(selectedCartItemIds);
		// Check if all items are selected by comparing selectedCount with totalCount
		if (totalsResult.selectedCount === totalCount) {
			setSelectAll(true); // All items are selected
		} else {
			setSelectAll(false); // Not all items are selected
		}

		// Set the fetched items
		setCartItems(allItems);
		setTotalCount(totalCount); // Set total count from the final result
		setOffset(newOffset); // Update offset after initial load
	};

	// Fetch more items without losing selection
	const fetchMoreItems = async () => {
		// Use the current offset to fetch the next batch
		const result = await triggerCart({ offset, limit, locale });
		if (result.data) {
			const newItems = result.data.cartItems.map((item) => ({
				...item,
				isSelected: selectedItems[item.cartItemId] ?? item.isSelected,
			}));

			setCartItems((prevItems) => [...prevItems, ...newItems]);

			// Update the offset only after successfully fetching the new batch
			const newOffset = offset + limit;
			setOffset(newOffset);

			// Set hasMore to false if all items have been fetched
			if (newOffset >= result.data.totalCount) {
				setHasMore(false);
			}
		} else {
			setHasMore(false);
		}
	};

	// Handle checkbox change using `cartItemId`
	const handleSelectItem = debounce(200, async (cartItemId) => {
		const updatedCartItems = cartItems.map((item) => {
			if (item.cartItemId === cartItemId) {
				return { ...item, isSelected: !item.isSelected };
			}
			return item;
		});
		setCartItems(updatedCartItems);
		const selectedCartItemIds = updatedCartItems
			.filter((item) => item.isSelected)
			.map((item) => item.cartItemId);
		setSelectedCartItemIds(selectedCartItemIds);
		// Update the selectedItems state with the new selection
		setSelectedItems((prevSelected) => ({
			...prevSelected,
			[cartItemId]: !prevSelected[cartItemId],
		}));

		// Update the selected state in the backend
		const selectedItem = updatedCartItems.find((item) => item.cartItemId === cartItemId);
		await updateCart({
			cartItemId: cartItemId,
			quantity: selectedItem.quantity,
			isSelected: selectedItem.isSelected,
		}).unwrap();

		// Fetch the updated totals
		await updateCartTotals();

		// Check if all items are selected after the change
		const allSelected = updatedCartItems.every((item) => item.isSelected);
		setSelectAll(allSelected);
	});

	// Function to handle updating quantity
	const handleQuantityChange = async (cartItemId, newQuantity) => {
		try {
			// Update the cart item quantity in the backend
			await updateCart({
				cartItemId: cartItemId,
				quantity: newQuantity,
			}).unwrap();

			// // update the data
			// const result = await triggerCart({ offset: 0, limit, locale }).unwrap();
			// setCartItems(result.cartItems);

			const reFetchResult = await triggerCart({
				offset: 0,
				limit: offset,
				locale,
			}).unwrap();
			const updatedBatch = reFetchResult.cartItems || [];

			// 3) Merge those updated items into your existing cartItems array
			setCartItems(updatedBatch);

			// Fetch the updated totals after changing the quantity
			await updateCartTotals();
		} catch (err) {
			console.error('Failed to update cart item quantity:', err);
		}
	};

	// Function to handle Select All
	const handleSelectAll = debounce(200, async () => {
		const updatedSelectAll = !selectAll;
		setSelectAll(updatedSelectAll);

		// Call the API to update all items' selection state
		await selectAllCartItems({
			isSelected: updatedSelectAll,
		}).unwrap();

		// Update the local state to reflect the selection state for all items
		const updatedCartItems = cartItems.map((item) => ({
			...item,
			isSelected: updatedSelectAll,
		}));
		setCartItems(updatedCartItems);
		// Update selectedCartItemIds in parent
		const selectedCartItemIds = updatedCartItems
			.filter((item) => item.isSelected)
			.map((item) => item.cartItemId);
		setSelectedCartItemIds(selectedCartItemIds);
		// Fetch the updated totals
		const result = await triggerGetCartTotals({ locale }).unwrap();
		setTotalMemberPrice(result.totalMemberPrice);
		setTotalNonMemberPrice(result.totalNonMemberPrice);
		setSelectedTotal(result.selectedCount);
		// Check if the selected count equals the total count
		if (result.selectedCount === totalCount) {
			setSelectAll(true); // All items are selected
		} else {
			setSelectAll(false); // Not all items are selected
		}
	});

	// Function to handle deleting single or multiple cart items
	const handleDeleteItem = async (cartItemIds) => {
		try {
			// Check if cartItemIds is an array (for bulk delete) or a single ID
			const idsToDelete = Array.isArray(cartItemIds) ? cartItemIds : [cartItemIds];

			// Call the delete API with the array of IDs
			await deleteCartItem(idsToDelete).unwrap();

			// Update the local state by filtering out the deleted items
			setCartItems((prevItems) =>
				prevItems.filter((item) => !idsToDelete.includes(item.cartItemId))
			);

			// Update the total count
			setTotalCount((prevCount) => prevCount - idsToDelete.length);

			// Refresh the cart totals
			await updateCartTotals();
		} catch (err) {
			console.error('Failed to delete cart item(s):', err);
		}
	};

	// useEffect
	// Call the function when the component mounts
	useEffect(() => {
		setCartItems([]); // Clear the cart items
		loadInitialCartItems();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	// Set handleDeleteItem in parent component (ShoppingCart.jsx)
	useEffect(() => {
		setHandleDeleteItemRef(() => handleDeleteItem);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [setHandleDeleteItemRef]);

	if (isLoading) {
		return <Loading />;
	}
	if (cartItems.length === 0) {
		return (
			<div className="flex h-full min-h-[200px] items-center justify-center">
				<p className="text-lg text-gray-500">{t('response.empty_item')}</p>
			</div>
		);
	}
	return (
		<>
			{/* Header */}
			<div className="hidden items-center justify-between pb-2 font-semibold sm:flex">
				<div className="w-2/6"></div>
				<div className="w-1/6 text-center"></div>
				<div className="w-1/12 text-center text-[#84818A]">
					{t('checkout.checkout_label_Unit_Price')}
				</div>
				<div className="w-1/12 text-center text-[#84818A]">
					{t('checkout.checkout_label_Quantity')}
				</div>
				<div className="w-1/12 text-center text-[#84818A]">
					{t('checkout.checkout_label_Item_Subtotal')}
				</div>
				<div className="w-1/12 text-center text-[#84818A]"></div>
			</div>
			{/* Select All Checkbox */}
			<div className="mb-4">
				<input
					type="checkbox"
					checked={selectAll}
					onChange={handleSelectAll}
					className="h-5 w-5"
				/>
				<label className="ml-2 text-base font-semibold text-[#1A3C40]">
					{t(`cart.cart_label_Select_All`)}
				</label>
				{/* Adding a badge-like style for totalCount */}
				<span className="ml-4 inline-flex items-center rounded-full bg-[#1A3C40] px-3 py-1 text-sm font-medium text-[#FFFFFF]">
					{/* Optionally add an icon before totalCount */}
					<svg
						className="mr-1 h-4 w-4 text-[#FFFFFF]"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						xmlns="http://www.w3.org/2000/svg">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M3 3h18l-1.68 16.2a2 2 0 01-1.992 1.8H6.672a2 2 0 01-1.992-1.8L3 3zm3 7h12m-9 4h6"
						/>
					</svg>
					{totalCount} {/* Display the total count */}
				</span>
			</div>

			<InfiniteScroll
				dataLength={cartItems.length}
				next={fetchMoreItems}
				hasMore={hasMore}
				loader={<Loading />}
				// loader={<p>Loading...</p>}
				endMessage={<></>}>
				{cartItems.map((item) => (
					<CartItem
						key={item.cartItemId}
						item={item}
						locale={locale}
						isMember={isMember}
						showQuantityControl={true} // Show quantity controls in active list
						handleQuantityChange={handleQuantityChange}
						handleShowModal={handleShowModal}
						handleSelectItem={handleSelectItem}
						t={t}
					/>
				))}
			</InfiniteScroll>
		</>
	);
}
