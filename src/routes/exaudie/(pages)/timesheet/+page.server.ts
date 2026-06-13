import type { PageServerLoad } from './$types';
import { genTImesheetPdf as genTimesheetPdf } from './(helpers)/GrenerateTimesheetPdf';

export const load: PageServerLoad = async () => {
	return;
};

export const actions = {
	generatePdf: async ({ request }) => {
		const data = await request.formData();
		const cvData = atob((data.get('cvData') ?? '') as string);

		const genCv = await genTimesheetPdf(cvData);

		return { success: true, data: { genCv } };
	}
};
