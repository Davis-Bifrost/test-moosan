import * as yup from 'yup';

export const nickname = 'nickname';
export const fullname = 'fullname';
export const emailAddress = 'emailAddress';
export const gender = 'gender';
export const dateOfBirth = 'dateOfBirth';

export const nicknameSchema = (t) =>
	yup.object({
		[`${nickname}`]: yup.string().required(t('personal_info.nickname.validate.required')),
	});

export const fullnameSchema = (t) =>
	yup.object({
		[`${fullname}`]: yup.string().required(t('personal_info.fullname.validate.required')),
	});

export const emailAddressSchema = (t) =>
	yup.object({
		[`${emailAddress}`]: yup
			.string()
			.email(t('personal_info.email_address.validate.invalid_format'))
			.matches(
				/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
				t('personal_info.email_address.validate.invalid_format')
			)
			.required(t('personal_info.email_address.validate.required')),
	});

export const generalSchema = () =>
	yup.object({
		[`${gender}`]: yup.string().optional(),
		[`${dateOfBirth}`]: yup.date().optional(),
	});
