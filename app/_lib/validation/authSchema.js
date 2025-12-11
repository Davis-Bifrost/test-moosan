import * as yup from 'yup';

export const name = 'name';
export const dialCode = 'dialCode';
export const phoneNumber = 'phoneNumber';
export const password = 'password';
export const referralCode = 'referralCode';
export const verificationCode = 'verificationCode';
export const termsAndConditions = 'termsAndConditions';
export const currentPassword = 'currentPassword';
export const newPassword = 'newPassword';
export const confirmPassword = 'confirmPassword';

const passwordValidation = (t, tKey) =>
	yup
		.string()
		.min(8, t(`${tKey}.validate.min_length`))
		.matches(/[a-z]/, t(`${tKey}.validate.lowercase`))
		.matches(/[A-Z]/, t(`${tKey}.validate.uppercase`))
		.matches(/[0-9]/, t(`${tKey}.validate.number`))
		.required(t(`${tKey}.validate.required`));

export const loginSchema = (t) =>
	yup.object({
		[`${dialCode}`]: yup.string().required(t('dial_code.validate.required')),
		[`${phoneNumber}`]: yup.string().required(t('phone_number.validate.required')),
		[`${password}`]: yup.string().required(t('password.validate.required')),
	});

export const verificationCodeSchema = (t) =>
	yup.object({
		[`${name}`]: yup.string().required(t('name.validate.required')),
		[`${dialCode}`]: yup.string().required(t('dial_code.validate.required')),
		[`${phoneNumber}`]: yup.string().required(t('phone_number.validate.required')),
		[`${password}`]: passwordValidation(t, 'password'),
		[`${referralCode}`]: yup.string().required(t('referral_code.validate.required')),
	});

export const signUpSchema = (t) =>
	yup.object({
		[`${verificationCode}`]: yup.string().required(t('verification_code.validate.required')),
		[`${termsAndConditions}`]: yup
			.boolean()
			.oneOf([true], t('terms_and_conditions.validate.required')),
	});

export const forgotPasswordSchema = (t) =>
	yup.object({
		[`${phoneNumber}`]: yup.string().required(t('phone_number.validate.required')),
		[`${verificationCode}`]: yup.string(),
	});

export const resetForgotPasswordSchema = (t) =>
	yup.object({
		[`${newPassword}`]: passwordValidation(t, 'forgot_password.password.new_password'),
		[`${confirmPassword}`]: yup
			.string()
			.oneOf(
				[yup.ref(`${newPassword}`), null],
				t('forgot_password.password.confirm_password.validate.not_match')
			)
			.required(t('forgot_password.password.confirm_password.validate.required')),
	});

export const resetPasswordSchema = (t) =>
	yup.object({
		[`${currentPassword}`]: yup
			.string()
			.required(t('login_security.password.current_password.validate.required')),
		[`${newPassword}`]: passwordValidation(t, 'login_security.password.new_password'),
		[`${confirmPassword}`]: yup
			.string()
			.oneOf(
				[yup.ref(`${newPassword}`), null],
				t('login_security.password.confirm_password.validate.not_match')
			)
			.required(t('login_security.password.confirm_password.validate.required')),
	});
