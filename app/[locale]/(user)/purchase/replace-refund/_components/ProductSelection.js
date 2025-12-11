'use client';
import { useLocale } from 'next-intl';
import React from 'react';

import ProductContainer from './ProductContainer';

import { useGetOrderDetailsQuery } from '@/app/_redux/services/purchaseApi';

/**
 *
 * @param root0
 * @param root0.orderId
 */
export function ProductSelection({ orderId }) {
	const locale = useLocale();

	const {
		data: orderData,
		error,
		isLoading,
	} = useGetOrderDetailsQuery({
		data: { orderId },
		locale: locale,
	});

	if (isLoading) return <p>Loading order details...</p>;
	if (error) return <p>Error loading order details</p>;

	return (
		<>
			<ProductContainer orderData={orderData} />
		</>
	);
}

/**
 *
 * @param root0
 * @param root0.orderData
 */
