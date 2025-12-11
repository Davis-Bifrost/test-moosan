import { useState, useEffect } from 'react';

/**
 * Custom hook for handling attribute selection and updating the available attributes and selected variant.
 *
 * @param {Object} data - The product data, including variants and attributes.
 * @param {string} locale - The locale to use for attribute values (e.g., en, fr).
 * @return {Object} An object containing selected attributes, available attributes, selected variant, and the handler for attribute selection.
 */
export function useAttributeSelection(data, locale) {
	const [selectedAttributes, setSelectedAttributes] = useState({});
	const [availableAttributes, setAvailableAttributes] = useState({});
	const [selectedVariant, setSelectedVariant] = useState(null);

	useEffect(() => {
		if (data && selectedAttributes) {
			const allAttributeIds = Array.from(
				new Set(
					data.productVariant.flatMap((variant) =>
						variant.productVariantAttribute.map(
							(attr) => attr.attributeValue.attribute.attributeId
						)
					)
				)
			);

			const allAttributesSelected = allAttributeIds.every(
				(attrId) => selectedAttributes[attrId]
			);

			if (allAttributesSelected) {
				const matchingVariant = data.productVariant.find((variant) =>
					variant.productVariantAttribute.every((attr) => {
						const attrId = attr.attributeValue.attribute.attributeId;
						const attrValue = attr.attributeValue.value[locale];
						return selectedAttributes[attrId] === attrValue;
					})
				);
				setSelectedVariant(matchingVariant);
			} else {
				setSelectedVariant(null);
			}
		}
	}, [selectedAttributes, data, locale]);

	const handleAttributeSelection = (attributeId, value) => {
		const updatedAttributes = { ...selectedAttributes };

		if (updatedAttributes[attributeId] === value) {
			delete updatedAttributes[attributeId];
		} else {
			updatedAttributes[attributeId] = value;
		}

		setSelectedAttributes(updatedAttributes);

		const newAvailableAttributes = {};
		const allAttributeIds = Array.from(
			new Set(
				data.productVariant.flatMap((variant) =>
					variant.productVariantAttribute.map(
						(attr) => attr.attributeValue.attribute.attributeId
					)
				)
			)
		);

		allAttributeIds.forEach((attrId) => {
			newAvailableAttributes[attrId] = new Set();
			const allValues = Array.from(
				new Set(
					data.productVariant.flatMap((variant) =>
						variant.productVariantAttribute
							.filter((attr) => attr.attributeValue.attribute.attributeId === attrId)
							.map((attr) => attr.attributeValue.value[locale])
					)
				)
			);

			allValues.forEach((value) => {
				const potentialSelection = { ...updatedAttributes, [attrId]: value };
				const matches = data.productVariant.some((variant) =>
					variant.productVariantAttribute.every((attr) => {
						const attrId = attr.attributeValue.attribute.attributeId;
						const attrValue = attr.attributeValue.value[locale];
						return (
							!potentialSelection[attrId] || potentialSelection[attrId] === attrValue
						);
					})
				);
				if (matches) {
					newAvailableAttributes[attrId].add(value);
				}
			});
		});

		setAvailableAttributes(newAvailableAttributes);
	};

	return { selectedAttributes, availableAttributes, selectedVariant, handleAttributeSelection };
}
