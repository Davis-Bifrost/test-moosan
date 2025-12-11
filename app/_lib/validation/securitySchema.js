import * as yup from 'yup';

export const currentPin = 'currentPin';
export const newPin = 'newPin';
export const confirmPin = 'confirmPin';

const pinValidation = (t) =>
	yup
		.string()
		.length(6, t('login_security.pin.new_pin.validate.length'))
		.matches(/^[0-9]+$/, t('login_security.pin.new_pin.validate.number'))
		.required(t('login_security.pin.new_pin.validate.required'));

export const changePinSchema = (t) =>
	yup.object({
		[currentPin]: pinValidation(t),
	});

export const upsertPinSchema = (t) =>
	yup.object({
		[newPin]: pinValidation(t),
		[confirmPin]: pinValidation(t).oneOf(
			[yup.ref(newPin)],
			t('login_security.pin.confirm_pin.validate.not_match')
		),
	});

export const currentPinSchema = (t) =>
	yup.object({
		[currentPin]: yup
			.string()
			.length(6, t('moosan_pay.pin.validate.length'))
			.matches(/^[0-9]+$/, t('moosan_pay.pin.validate.number'))
			.required(t('moosan_pay.pin.validate.required')),
	});
