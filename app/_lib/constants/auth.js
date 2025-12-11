const DEFAULT_PATH = '/';
const SIGN_IN_PATH = '/login';
const SIGN_OUT_PATH = '/logout';
const PUBLIC_PATHS = [
	'/',
	'/choose-country-region',
	'/login',
	'/signup',
	'/membership',
	'/games',
	'/events',
	'/plantation',
	'/privacy-policy',
	'/terms-of-service',
	'/forgot-password',
];
const RESTRICT_AUTHENTICATED_PATHS = ['/login', '/signup', '/forgot-password'];
const REDIRECT_AUTHENTICATED_PATH = '/dashboard';
const REDIRECT_UNAUTHENTICATED_PATH = '/login';

export {
	DEFAULT_PATH,
	SIGN_IN_PATH,
	SIGN_OUT_PATH,
	PUBLIC_PATHS,
	RESTRICT_AUTHENTICATED_PATHS,
	REDIRECT_AUTHENTICATED_PATH,
	REDIRECT_UNAUTHENTICATED_PATH,
};
