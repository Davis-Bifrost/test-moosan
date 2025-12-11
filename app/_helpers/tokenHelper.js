import jwt from 'jsonwebtoken';
import moment from 'moment';

import { getRefreshToken } from '@/app/_lib/services/repositories/authRepository';

// Cache configuration
const CACHE_CONFIG = {
	refreshThresholdMinutes: 5,
	refreshCooldownMs: 10000, // Prevent refresh spam
	maxRetries: 3,
};

// Token cache with TTL
const tokenCache = {
	token: null,
	expiryTime: null,
	lastRefreshAttempt: null,
};

export const ensureValidToken = async (token) => {
	try {
		// Basic validation
		if (!token || typeof token !== 'string') {
			return null;
		}

		// Decode JWT
		const decodedJWT = jwt.decode(token);
		if (!decodedJWT?.exp) {
			return null;
		}

		// Check if token is near expiry and refresh it
		const currentDateTime = moment().utc();
		const expiryDateTime = moment.unix(decodedJWT?.exp).utc();
		const refreshThreshold = moment(expiryDateTime).subtract(
			CACHE_CONFIG.refreshThresholdMinutes,
			'minutes'
		); // Refresh 5 minutes before expiry

		// Check cache
		if (
			tokenCache.token === token &&
			tokenCache.expiryTime &&
			currentDateTime.isBefore(refreshThreshold)
		) {
			return token;
		}

		// Check if refresh is needed
		if (currentDateTime.isAfter(refreshThreshold)) {
			// Prevent refresh spam
			const now = Date.now();
			if (
				tokenCache.lastRefreshAttempt &&
				now - tokenCache.lastRefreshAttempt < CACHE_CONFIG.refreshCooldownMs
			) {
				return token;
			}

			// Attempt refresh
			tokenCache.lastRefreshAttempt = now;
			let retries = 0;
			while (retries < CACHE_CONFIG.maxRetries) {
				try {
					const result = await getRefreshToken(token);
					const newToken = result.accessToken;

					// Decode new JWT
					const newDecodedJWT = jwt.decode(newToken);
					if (!newDecodedJWT?.exp) {
						console.error('New token is invalid');
						return null;
					}

					// Update cache
					tokenCache.token = newToken;
					tokenCache.expiryTime = moment.unix(newDecodedJWT.exp).utc();

					return newToken;
				} catch (error) {
					retries++;
					console.error(`Token refresh attempt ${retries} failed:`, error);

					if (retries === CACHE_CONFIG.maxRetries) {
						console.error('Max refresh retries exceeded');
						return null;
					}

					// Wait before retry
					await new Promise((resolve) => setTimeout(resolve, 1000 * retries));
				}
			}
		}

		// Update cache for valid token
		tokenCache.token = token;
		tokenCache.expiryTime = expiryDateTime;

		return token;
	} catch (error) {
		console.error('Token validation/refresh failed:', error);
		return null;
	}
};

export const clearTokenCache = () => {
	tokenCache.token = null;
	tokenCache.expiryTime = null;
	tokenCache.lastRefreshAttempt = null;
};
