import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { postalCode } from './(helpers)/ScrollWindowHelpers';
import type { PostalCodeType } from '$lib/types/PostalCodeType';

export const load: PageServerLoad = async ({ params }) => {
	return {};
};
export const actions: Actions = {
	searchPostalcode: async ({ request }) => {
		const formData = await request.formData();
		const query = (formData.get('query') ?? '').toString();

		const filter = postalCode.filter((val) => {
			const lowQuery = query.toLowerCase();

			const kode_pos = val.kode_pos;
			const provinsi = val.provinsi.toLowerCase();
			const kota = val.kota.toLowerCase();
			const kecamatan = val.kecamatan.toLowerCase();
			const kelurahan = val.kelurahan.toLowerCase();

			return (
				kode_pos.includes(lowQuery) ||
				provinsi.includes(lowQuery) ||
				kota.includes(lowQuery) ||
				kecamatan.includes(lowQuery) ||
				kelurahan.includes(lowQuery)
			);
		});
		console.log('filter', filter);

		if (filter.length > 0) return filter as PostalCodeType[];

		return fail(400, { message: 'Data no found' });
	}
};
