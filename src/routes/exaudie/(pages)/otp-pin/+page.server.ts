import { getIsDefineSchema, getPersent } from '$lib/helpers/CommonHelpers.js';
import { fail } from '@sveltejs/kit';
import type { PageServerLoad } from './$types.js';
import { getDateFormIso, getIsoFormDate } from '$lib/helpers/DateFormaterMoment.js';
import moment from 'moment';

let countRqsOtp: number = 0;

export const load: PageServerLoad = async ({ cookies, params }) => {
	countRqsOtp += 1;

	const date: Date = new Date();
	const isoData: string = getIsoFormDate({ date: date });
	console.log('date:', date, date.getHours());
	console.log('getIsoFormDate:', isoData);
	console.log('getDateFormIso:', getDateFormIso({ isoDate: isoData }));

	console.log(
		'moment format:',
		moment(getDateFormIso({ isoDate: isoData })).format('DD/MM/YYYY HH:mm:ss')
	);

	return {};
};

export const actions = {
	requestOtp: async ({ request }) => {
		const data = await request.formData();
		const otp = data.get('otp') ?? '';

		countRqsOtp += 1;

		await new Promise((e) => setTimeout(e, 1000));

		if (countRqsOtp === 3) return { message: 'otp valid' };

		return fail(401, { message: 'otp invalid' });
	},
	confirmOtp: async ({ request }) => {
		const data = await request.formData();
		const otp = data.get('otp') ?? '';

		await new Promise((e) => setTimeout(e, 1000));

		if (otp === '123456') return { message: 'otp valid' };

		return fail(401, { message: 'otp invalid' });
	}
};

/**
 * ActionResult example

{
  "type": "success",
  "status": 200,
  "data": {
    "message": "otp valid"
  }
}

 * 
 
{
  "type": "failure",
  "status": 400,
  "data": {
    "message": "otp invalid"
  }
}

*

{
  "type": "error",
  "error": {
    "message": "Internal Error"
  },
  "status": 500
}
*/
