import jwt from 'jsonwebtoken';
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

import { clearTokenCache, ensureValidToken } from '@/app/_helpers/tokenHelper';
import { getLogin, getSignUp } from '@/app/_lib/services/repositories/authRepository';

export const authOptions = {
	providers: [
		CredentialsProvider({
			name: 'Credentials',
			credentials: {
				dialCode: { label: 'Dial Code', type: 'text' },
				phoneNumber: { label: 'Phone Number', type: 'text' },
				password: { label: 'Password', type: 'password' },
			},
			async authorize(credentials) {
				try {
					switch (credentials.authMethod) {
						case 'LOGIN':
							return await getLogin({
								dialCode: credentials.dialCode,
								phoneNumber: credentials.phoneNumber,
								password: credentials.password,
							});
						case 'SIGNUP':
							return await getSignUp({
								dialCode: credentials.dialCode,
								phoneNumber: credentials.phoneNumber,
								verificationCode: credentials.verificationCode,
							});
						default:
							throw new Error('Invalid auth method');
					}
				} catch (error) {
					throw new Error(error.message || 'Authentication failed!');
				}
			},
		}),
	],
	callbacks: {
		async session({ session, token }) {
			// Default values
			session.accessToken = token.accessToken;

			// Custom values
			// session.id = token.id;
			session.userId = token.userId;
			session.username = token.username;
			session.cca2 = token.cca2;

			return session;
		},
		async jwt({
			user, // first time this callback is called on a new session (first time user logs in)
			token, // token will be available after the first login
		}) {
			// First time user logs in
			if (user) {
				const accessToken = user?.accessToken;
				const decodedJWT = jwt.decode(accessToken);

				token = {
					accessToken,
					name: decodedJWT.name,
					email: decodedJWT.email,
					picture: decodedJWT.profilePicUrl,
					userId: decodedJWT.userId,
					username: decodedJWT.username,
					cca2: decodedJWT.cca2,
				};
			}

			// // Decode JWT
			// const accessToken = token?.accessToken;
			// const decodedJWT = jwt.decode(accessToken);

			// // Check if token is expired and refresh it
			// const currentDateTime = moment().utc();
			// const expiryDateTime = moment.unix(decodedJWT?.exp).utc();
			// const refreshThreshold = moment(expiryDateTime).subtract(5, 'minutes');
			// if (currentDateTime.isAfter(refreshThreshold)) {
			// 	try {
			// 		const result = await getRefreshToken(accessToken);
			// 		token.accessToken = result.accessToken;
			// 	} catch {
			// 		token = null;
			// 	}
			// }

			// Refresh token if needed
			const newAccessToken = await ensureValidToken(token.accessToken);
			if (!newAccessToken) {
				// Clear token cache
				clearTokenCache();
			}
			token.accessToken = newAccessToken;

			return token;
		},
	},
	pages: {
		signIn: '/login',
		signOut: '/logout',
	},
	secret: process.env.NEXTAUTH_SECRET,
	session: { strategy: 'jwt' },
	jwt: {
		secret: process.env.NEXTAUTH_SECRET,
	},
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
