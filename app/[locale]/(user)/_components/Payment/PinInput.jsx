import React, { useState, useRef, useEffect } from 'react';

import { cn } from '@/app/_lib/utils';

/**
 * PinInput component renders a flexible digit PIN input field.
 * It integrates with react-hook-form and supports custom validation.
 * @param {Object} props
 * @param {string} props.name - Name of the input for react-hook-form.
 * @param {function} props.register - React Hook Form's register function.
 * @param {Object} props.error - Error message object for validation.
 * @param {function} props.onComplete - Callback to return complete PIN to parent component.
 * @return {JSX.Element} The rendered component.
 */
export default function PinInput({ name, register, error, setValue, resetTrigger }) {
	const [pin, setPin] = useState(['', '', '', '', '', '']);
	const inputRefs = useRef([]);

	useEffect(() => {
		if (resetTrigger) {
			setPin(['', '', '', '', '', '']);
			setValue(name, '');
			inputRefs.current[0]?.focus();
		}
	}, [name, resetTrigger, setValue]);

	const handleChange = (index, value) => {
		const digitRegex = /^\d*$/;
		if (value.length <= 1 && digitRegex.test(value)) {
			const newPin = [...pin];
			newPin[index] = value;
			setPin(newPin);

			// if (newPin.every((digit) => digit !== '')) {
			setValue(name, newPin.join(''));
			// }

			// Move to next input if value is entered
			if (value !== '' && index < 5) {
				inputRefs.current[index + 1]?.focus();
			}

			// If the last digit (index 5) is entered, remove focus from all inputs
			if (index === 5 && value !== '') {
				inputRefs.current[index]?.blur();
			}
		}
	};

	const handleKeyDown = (index, e) => {
		if (e.key === 'Backspace' && pin[index] === '' && index > 0) {
			inputRefs.current[index - 1]?.focus();
		}
	};

	return (
		<div className="flex space-x-2">
			{pin.map((digit, index) => (
				<input
					key={index}
					type="text"
					inputMode="numeric"
					maxLength={1}
					value={digit ? '•' : ''}
					onChange={(e) => handleChange(index, e.target.value)}
					onKeyDown={(e) => handleKeyDown(index, e)}
					ref={(el) => (inputRefs.current[index] = el)}
					className={cn(
						'h-12 w-12 select-none rounded-md border-2 border-gray-300 text-center text-2xl focus:border-green-500 focus:outline-none focus:ring-green-500',
						{ 'border-red-500 focus:border-red-500 focus:ring-red-500': error }
					)}
					aria-label={`${name} digit ${index + 1}`}
				/>
			))}
			<input type="hidden" value={pin.join('')} {...register(name)} />
		</div>
	);
}
