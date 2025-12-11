import * as yup from 'yup';

export const fullName = 'fullName';
export const cca2 = 'cca2';
export const idd = 'idd';
export const phoneNumber = 'phoneNumber';
export const addressLine1 = 'addressLine1';
export const addressLine2 = 'addressLine2';
export const city = 'city';
export const state = 'state';
export const postalCode = 'postalCode';
export const country = 'country';
export const isDefaultAddress = 'isDefaultAddress';

export const addressSchema = (t) =>
	yup.object({
		[`${phoneNumber}`]: yup.string().required(t('address.phone_number.validate.required')),
		[`${fullName}`]: yup.string().required(t('address.full_name.validate.required')),
		[`${addressLine1}`]: yup.string().required(t('address.address_line_1.validate.required')),
		[`${addressLine2}`]: yup.string().required(t('address.address_line_2.validate.required')),
		[`${city}`]: yup.string().required(t('address.city.validate.required')),
		[`${state}`]: yup.string().required(t('address.state.validate.required')),
		[`${postalCode}`]: yup.string().required(t('address.postal_code.validate.required')),
		[`${country}`]: yup.string(),
		[`${isDefaultAddress}`]: yup.boolean(),
	});

export const billingAddressSchema = (t) =>
	yup.object({
		[`${cca2}`]: yup.string().required(t('billing_information.cca2.validate.required')),
		[`${phoneNumber}`]: yup
			.string()
			.required(t('billing_information.phone_number.validate.required')),
		[`${fullName}`]: yup
			.string()
			.required(t('billing_information.full_name.validate.required')),
		[`${addressLine1}`]: yup
			.string()
			.required(t('billing_information.address_line_1.validate.required')),
		[`${addressLine2}`]: yup
			.string()
			.required(t('billing_information.address_line_2.validate.required')),
		[`${postalCode}`]: yup
			.string()
			.required(t('billing_information.postal_code.validate.required')),
		[`${city}`]: yup.string().required(t('billing_information.city.validate.required')),
		[`${state}`]: yup.string().required(t('billing_information.state.validate.required')),
	});
