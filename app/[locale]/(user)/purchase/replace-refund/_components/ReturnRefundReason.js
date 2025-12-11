import React from 'react';

/**
 *
 * @param root0
 * @param root0.t
 * @param root0.description
 * @param root0.setDescription
 * @param root0.selectedReason
 * @param root0.setSelectedReason
 * @param root0.issue - The current issue, like 'received' or 'not received'
 */
export default function ReturnRefundReason({
	t,
	description,
	setDescription,
	selectedReason,
	setSelectedReason,
	issue,
}) {
	const getEnumValueFromString = (value) => {
		const mapping = {
			'missing-parts': 'MISSING_PARTS',
			'wrong-item': 'WRONG_ITEM',
			'damaged-item': 'DAMAGED_ITEM',
			'defective-product': 'DEFECTIVE_PRODUCT',
			'return-sealed': 'RETURN_SEALED',
			'parcel-not-delivered': 'PARCEL_NOT_DELIVERED',
			'empty-parcel': 'EMPTY_PARCEL',
		};
		return mapping[value] || null;
	};

	const getStringFromEnum = (enumValue) => {
		const reverseMapping = {
			MISSING_PARTS: 'missing-parts',
			WRONG_ITEM: 'wrong-item',
			DAMAGED_ITEM: 'damaged-item',
			DEFECTIVE_PRODUCT: 'defective-product',
			RETURN_SEALED: 'return-sealed',
			PARCEL_NOT_DELIVERED: 'parcel-not-delivered',
			EMPTY_PARCEL: 'empty-parcel',
		};
		return reverseMapping[enumValue] || '';
	};

	const handleReasonChange = (e) => {
		const selectedValue = e.target.value;
		const enumValue = getEnumValueFromString(selectedValue);
		setSelectedReason(enumValue);
	};

	// Define options based on issue type
	const getReasonOptions = () => {
		if (issue === 'received') {
			return (
				<>
					<option value="missing-parts">{t('return_refund_reason.missing')}</option>
					<option value="wrong-item">{t('return_refund_reason.wrong')}</option>
					<option value="damaged-item">{t('return_refund_reason.damage')}</option>
					<option value="defective-product">{t('return_refund_reason.defective')}</option>
					<option value="return-sealed">{t('return_refund_reason.return_sealed')}</option>
				</>
			);
		} else {
			return (
				<>
					<option value="parcel-not-delivered">
						{t('return_refund_reason.parcel_not_delivered')}
					</option>
					<option value="missing-parts">{t('return_refund_reason.missing')}</option>
					<option value="empty-parcel">{t('return_refund_reason.empty_parcel')}</option>
				</>
			);
		}
	};

	return (
		<div className="space-y-6 rounded-md bg-white p-6 shadow-md">
			<h2 className="text-start text-2xl font-bold"> {t('return_refund_reason.title')}</h2>
			<div className="flex flex-col gap-6">
				{/* Dropdown for Reason */}
				<div className="flex gap-4">
					<div className="flex w-1/3 flex-col">
						<label htmlFor="reason" className="text-lg">
							{t('return_refund_reason.reason')}
						</label>
					</div>
					<div className="flex-1">
						<select
							id="reason"
							className="w-full rounded-md border border-gray-300 p-3 focus:ring-2 focus:ring-blue-400"
							onChange={handleReasonChange}
							value={getStringFromEnum(selectedReason) || ''}>
							{/* Placeholder option */}
							<option value="" disabled>
								{t('return_refund_reason.reason_placeholder')}
							</option>
							{/* Dynamic options */}
							{getReasonOptions()} {/* Conditionally render options */}
						</select>
					</div>
				</div>

				{/* Description Section */}
				<div className="flex gap-4">
					<div className="flex w-1/3 flex-col">
						<label htmlFor="description" className="text-lg">
							{t('return_refund_reason.description')}
						</label>
					</div>
					<div className="flex-1">
						<textarea
							id="description"
							className="w-full rounded-md border border-gray-300 p-3 focus:ring-2 focus:ring-blue-400"
							rows="5"
							placeholder={t('return_refund_reason.description_placeholder')}
							value={description}
							onChange={(e) => setDescription(e.target.value)}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
