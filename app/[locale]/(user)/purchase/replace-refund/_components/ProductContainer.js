import { useSearchParams, useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';

import ProductList from './ProductList';
import ProofUpload from './ProofUpload';
import RefundDetails from './ReturnRefundDetails';
import ReturnRefundReason from './ReturnRefundReason';
import SelectedItemsDisplay from './SelectedItemDisplay';

import { useRequestReturnRefundMutation } from '@/app/_redux/services/purchaseApi';
import { setSelectedItems } from '@/app/_redux/slices/SelectedItemsSlice';
import { setSelectedQuantities } from '@/app/_redux/slices/SelectedQuantitiesSlice';

/**
 *
 * @param root0
 * @param root0.orderData
 */
export default function ProductContainer({ orderData }) {
	const t = useTranslations('PurchasePage');
	const locale = useLocale();
	const orderItems = orderData?.orderItems || [];

	const dispatch = useDispatch();
	const [quantities, setQuantities] = useState(
		orderData?.orderItems?.map((item) => item.quantity) || []
	);
	const [selectedProducts, setSelectedProducts] = useState(orderItems.map(() => false));
	const [selectAll, setSelectAll] = useState(false);
	const [confirmed, setConfirmed] = useState(false);
	const [finalQuantities, setFinalQuantities] = useState([]);
	const [description, setDescription] = useState(''); // State for description
	const [selectedReason, setSelectedReason] = useState(''); // State for reason

	const searchParams = useSearchParams();
	const router = useRouter();
	const issueType = searchParams.get('issue');

	const [requestReturnRefund, { isLoading, error }] = useRequestReturnRefundMutation();

	useEffect(() => {
		setSelectAll(selectedProducts.every((selected) => selected));
	}, [selectedProducts]);

	// Early return if there are no products
	if (!orderItems.length) return <p>No products found for this order.</p>;

	const handleProductChange = (index) => {
		const newSelectedProducts = [...selectedProducts];
		const newQuantities = [...quantities];
		newSelectedProducts[index] = !newSelectedProducts[index];

		if (!newSelectedProducts[index]) {
			newQuantities[index] = 0;
		} else {
			newQuantities[index] = orderItems[index].quantity;
		}

		setSelectedProducts(newSelectedProducts);
		setQuantities(newQuantities);
	};

	const handleSelectAllChange = (event) => {
		const isChecked = event.target.checked;
		setSelectAll(isChecked);
		setSelectedProducts(orderItems.map(() => isChecked));
	};

	const handleIncrement = (index) => {
		const newQuantities = [...quantities];
		if (newQuantities[index] < orderItems[index].quantity) {
			newQuantities[index] = newQuantities[index] + 1;
			setQuantities(newQuantities);
		}
	};

	const handleDecrement = (index) => {
		const newQuantities = [...quantities];
		if (newQuantities[index] > 1) {
			newQuantities[index] = newQuantities[index] - 1;
			setQuantities(newQuantities);
		}
	};

	const handleConfirm = () => {
		const selectedQuantities = quantities.filter((_, index) => selectedProducts[index]);
		setFinalQuantities(selectedQuantities);
		setConfirmed(true);
	};

	const handleSetSelectedItems = () => {
		dispatch(setSelectedItems(selectedItems));
		localStorage.setItem('selectedItems', JSON.stringify(selectedItems));
	};

	const handleSetSelectedQuantities = () => {
		dispatch(setSelectedQuantities(selectedQuantities));
		localStorage.setItem('selectedQuantities', JSON.stringify(selectedQuantities));
	};

	const editItems = () => {
		setConfirmed(false);
	};

	const handleRedirect = (orderId, issueType) => {
		router.push(`/purchase/return-refund/detail/${orderId}?issue=${issueType}`);
	};

	const convertIssueType = (issue) => {
		if (issue === 'received') {
			return 'RECEIVED_WITH_ISSUES';
		} else if (issue === 'not received') {
			return 'NOT_RECEIVED';
		} else {
			throw new Error('Invalid issue type');
		}
	};

	const calculateItemAmount = () => {
		let itemAmount = 0;

		// calculate the total for each item
		selectedItems.forEach((item, index) => {
			const itemQuantity = finalQuantities[index];
			const itemPrice = item.productPrice;
			itemAmount += itemQuantity * itemPrice;
		});

		return itemAmount;
	};

	const calculateActualRefundAmount = () => {
		let totalRefund = 0;

		let itemAmount = calculateItemAmount();

		const shippingFee = orderData.shippingFee;
		totalRefund = itemAmount + shippingFee;

		return totalRefund;
	};

	const onSubmit = async (e) => {
		e.preventDefault();

		try {
			// prepare return refund data
			const returnRefundData = {
				description: description || '',
				//TODO: record images url once uploaded to cloud storage
				images: [],
				currency: orderData.currency,
				orderItemId: selectedItems.map((item) => item.orderItemId),
				itemAmount: calculateItemAmount(),
				shippingFee: orderData.shippingFee,
				shippingFeeTax: orderData.tax || 0,
				actualAmount: calculateActualRefundAmount(),
				pointAmount: orderData.pointUsed || 0,
				coinAmount: 0,
				userId: orderData.userId,
				orderId: orderData.orderId,
				returnCategoryId: convertIssueType(issueType),
				...(issueType === 'received' ? { returnRefundStatus: 'PENDING' } : {}),
				...(issueType === 'not received' ? { refundStatus: 'PENDING' } : {}),
				...(issueType === 'received' ? { receivedIssueReasonId: selectedReason } : {}),
				...(issueType === 'not received' ? { notReceivedReasonId: selectedReason } : {}),
				returnSolutionId: issueType === 'received' ? 'RETURN_REFUND' : 'REFUND',
			};

			await requestReturnRefund({
				data: returnRefundData,
				issue: issueType,
			}).unwrap();

			handleRedirect(orderData.orderId, issueType);
		} catch (err) {
			console.error('Failed to create return refund request:', err);
		}
	};

	const selectedItems = confirmed
		? orderItems.filter((_, index) => selectedProducts[index])
		: orderItems;
	const selectedQuantities = quantities.filter((_, index) => selectedProducts[index]);

	return (
		<div className="space-y-4">
			{/* Return/Refund Items (conditionally rendered) */}
			<div className="mb-6 rounded-md bg-white shadow-md">
				<div className="space-y-1 p-4">
					<h2 className="text-2xl font-bold">{t('request_return_refund.content')}</h2>
					<p className="text-base text-[rgba(0,0,0,0.5)]">
						{t('request_return_refund.reminder')}
					</p>
				</div>

				{confirmed && selectedItems && (
					<SelectedItemsDisplay
						selectedItems={selectedItems}
						finalQuantities={finalQuantities}
						editItems={editItems}
						handleSetSelectedItems={handleSetSelectedItems}
						handleSetSelectedQuantities={handleSetSelectedQuantities}
						locale={locale}
						orderData={orderData}
						t={t}
					/>
				)}

				{!confirmed && (
					<ProductList
						orderItems={orderItems}
						selectedProducts={selectedProducts}
						handleProductChange={handleProductChange}
						handleIncrement={handleIncrement}
						handleDecrement={handleDecrement}
						selectAll={selectAll}
						handleSelectAllChange={handleSelectAllChange}
						handleConfirm={handleConfirm}
						locale={locale}
						t={t}
						orderData={orderData}
						quantities={quantities}
					/>
				)}
			</div>

			{/* Return/Refund Reasons */}
			<ReturnRefundReason
				t={t}
				description={description}
				setDescription={setDescription}
				selectedReason={selectedReason}
				setSelectedReason={setSelectedReason}
				issue={issueType}
			/>

			{/* Return/Refund Details */}
			<RefundDetails
				t={t}
				orderData={orderData}
				selectedItems={selectedItems}
				finalQuantities={finalQuantities}
			/>

			{/* Proof */}
			<ProofUpload t={t} />

			{/* Submit button */}
			<div className="flex justify-center space-y-6">
				<button
					className="w-screen rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2 text-lg font-semibold text-white sm:w-auto"
					onClick={onSubmit}
					disabled={isLoading}>
					{isLoading
						? t('request_return_refund.loading')
						: t('request_return_refund.submit_button')}
				</button>
			</div>
		</div>
	);
}
