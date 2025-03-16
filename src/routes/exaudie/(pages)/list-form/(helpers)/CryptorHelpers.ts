import { PUBLIC_SECRET_KEY } from '$env/static/public';
import CryptoJS from 'crypto-js';

export const encrypt = (value: any) => {
	return CryptoJS.AES.encrypt(JSON.stringify(value), PUBLIC_SECRET_KEY).toString();
};

export const decrypt = (value: any) => {
	const decript = CryptoJS.AES.decrypt(value?.toString(), PUBLIC_SECRET_KEY).toString(
		CryptoJS.enc.Utf8
	);

	return JSON.parse(decript);
};
