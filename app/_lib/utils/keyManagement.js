import crypto from 'crypto';

const secretKey = process.env.NEXT_PUBLIC_PIN_SECRET_KEY;
const saltKey = process.env.NEXT_PUBLIC_PIN_SALT_KEY;
const algorithm = 'aes-256-cbc'; // AES encryption algorithm
const keySize = 32; // 256 bits = 32 bytes
const iterations = 1000; // For key derivation using PBKDF2
const ivLength = 16; // AES uses a 16-byte IV

export const encrypt = (data) => {
	try {
		if (!secretKey || !saltKey) throw new Error('Secret key or salt key not found');

		// Derive a key from the secretKey and salt using PBKDF2
		const key = crypto.pbkdf2Sync(secretKey, saltKey, iterations, keySize, 'sha256');

		// Generate a random IV (initialization vector)
		const iv = crypto.randomBytes(ivLength);

		// Create the cipher instance
		const cipher = crypto.createCipheriv(algorithm, key, iv);

		// Encrypt the pin
		let encrypted = cipher.update(data, 'utf-8', 'base64');
		encrypted += cipher.final('base64');

		// Concatenate IV and the encrypted ciphertext
		const encryptedWithIv = Buffer.concat([iv, Buffer.from(encrypted, 'base64')]);

		// Return the encrypted data in base64 format
		return encryptedWithIv.toString('base64');
	} catch (error) {
		throw error;
	}
};

export const decrypt = (encryptedData) => {
	try {
		if (!secretKey || !saltKey) throw new Error('Secret key or salt key not found');

		// Derive the key using PBKDF2
		const key = crypto.pbkdf2Sync(secretKey, saltKey, iterations, keySize, 'sha256');

		// Decode the encrypted data from base64
		const encrypted = Buffer.from(encryptedData, 'base64');

		// Extract the IV from the encrypted data
		const iv = encrypted.subarray(0, ivLength);

		// Extract the encrypted ciphertext
		const ciphertext = encrypted.subarray(ivLength);

		// Create a decipher instance
		const decipher = crypto.createDecipheriv(algorithm, key, iv);

		// Decrypt the data
		let decrypted = decipher.update(ciphertext.toString('base64'), 'base64', 'utf-8');
		decrypted += decipher.final('utf-8');

		return decrypted;
	} catch (error) {
		throw error;
	}
};
