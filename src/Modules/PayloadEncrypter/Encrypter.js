import crypto from 'crypto';

export default class Encrypter {
	constructor() {
		this.encryptionSecret = 'mW3EgB7o4E05ZMF5qQYQ'; // this key might change regularly; I am not sure
	}

	encrypt(payload) {
		const secretHash = crypto.createHash('sha256').update(this.encryptionSecret).digest();
		const randomBytes = crypto.randomBytes(16);

		const encryptedPayload = crypto.createCipheriv('aes-256-ctr', secretHash, randomBytes);
		const final = encryptedPayload.update(payload, 'utf8', 'hex') + encryptedPayload.final('hex');

		return randomBytes.toString('hex') + final;
	}
}

