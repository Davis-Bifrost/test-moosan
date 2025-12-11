import React from 'react';

/**
 *
 * @param root0
 * @param root0.currencySymbol
 * @param root0.totalNonMemberPrice
 * @param root0.totalMemberPrice
 * @param root0.isMember
 * @param root0.t
 */
export default function SubtotalSection({
	currencySymbol,
	totalNonMemberPrice,
	totalMemberPrice,
	isMember,
	t,
}) {
	return (
		<>
			{/* Subtotal Section */}
			<div className="m-4 flex flex-col items-end">
				{/* Member pricing */}
				{isMember === null ? (
					<>
						<p className="mb-2 text-lg font-semibold text-[#1A3C40]">
							{t('checkout.checkout_label_Total')} {currencySymbol}
							{totalNonMemberPrice}
						</p>
					</>
				) : (
					<p className="mb-2 text-lg font-semibold text-[#1A3C40]">
						{t('checkout.checkout_label_Total')} {currencySymbol}
						{totalMemberPrice}
					</p>
				)}
			</div>
		</>
	);
}
