import Image from 'next/image';
import React from 'react';

import PointIcon from '@/public/icons/user/dashboard/points.png';

/**
 *
 * @param root0
 * @param root0.walletBalance
 * @param root0.applyPoints
 * @param root0.setApplyPoints
 * @param root0.t
 * @param root0.currencySymbol
 * @param root0.finalTotal
 * @param root0.points
 */
export default function PointSection({
	walletBalance,
	applyPoints,
	setApplyPoints,
	t,
	currencySymbol,
	finalTotal,
	points,
}) {
	const pointsToDeduct = walletBalance > finalTotal ? finalTotal : walletBalance;
	return (
		<>
			<div className="my-2 flex w-full items-center justify-between">
				{/* Left side: Image, label, and wallet balance */}
				<div className="flex items-center space-x-3">
					<Image
						src={PointIcon}
						alt={'Points icon'}
						width={30}
						height={30}
						loading="lazy"
						priority={false}
						draggable={false}
					/>
					<span className="text-lg font-semibold text-[#1A3C40]">
						{t('checkout.checkout_label_Moonsan_Point_value', { value: walletBalance })}
					</span>
				</div>

				{/* Right side: Checkbox */}
				<label className="flex items-center space-x-2">
					<span className="text-sm font-medium text-gray-700">
						{/* Conditionally show points or pointsToDeduct based on applyPoints */}
						{`-[${currencySymbol}${applyPoints ? points : pointsToDeduct}]`}
					</span>
					<input
						type="checkbox"
						id="applyPoints"
						className="h-5 w-5 rounded border-gray-300 bg-white text-[#1A3C40] focus:ring-[#1A3C40]"
						onChange={(e) => setApplyPoints(e.target.checked)}
						checked={applyPoints}
						disabled={walletBalance === 0}
					/>
				</label>
			</div>
		</>
	);
}
