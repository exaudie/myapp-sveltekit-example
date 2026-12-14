import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { decrypt, encrypt } from './(helpers)/CryptorHelpers';
import { products } from './(helpers)/SeederData';

export const load: PageServerLoad = ({ request }) => {
	console.log('request', request);
	console.log('request', JSON.parse(request.headers.get('sec-ch-ua-platform') as string));

	const post = true;

	if (post) {
		return { products: products.filter((val) => val.id !== 0) };
	}

	const dtasli =
		"annot find type definition file for 'cookie'. The file is in the program because: Entry point for implicit type library 'cookie'ts JSON schema for the TypeScript compiler's configuration file";
	const hencript = encrypt(dtasli);
	const hdecript = decrypt(hencript);

	console.log('text asli', dtasli);
	console.log('hencript', hencript);
	console.log('decrip', hdecript);

	error(404, 'Data not found');
};
