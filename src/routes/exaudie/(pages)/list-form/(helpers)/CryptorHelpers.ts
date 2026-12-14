import { PUBLIC_SECRET_KEY } from '$app/env/public';
import CryptoJS from 'crypto-js';

export const encrypt = (value: unknown) => {
	try {
		return CryptoJS.AES.encrypt(JSON.stringify(value), PUBLIC_SECRET_KEY).toString();
	} catch {
		return null;
	}
};

export const decrypt = async (value: unknown) => {
	try {
		const strValue = value as string;
		const decript = CryptoJS.AES.decrypt(strValue, PUBLIC_SECRET_KEY).toString(CryptoJS.enc.Utf8);

		return await JSON.parse(decript);
	} catch {
		return null;
	}
};
