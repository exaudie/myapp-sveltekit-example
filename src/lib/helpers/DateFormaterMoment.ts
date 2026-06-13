import moment from 'moment';
import { isEmptyTo } from './DefaultValue';

export const parseToDate = (value?: string, prm?: { defValue?: string }) => {
	try {
		return dateParse(value);
	} catch (_) {
		return prm?.defValue ?? '';
	}
};

const dateParse = (value?: string) => {
	try {
		const clerVal = isEmptyTo(value, { defValue: '' });
		if (clerVal === '') throw Error('Parameter is empty!');

		const regIsoDate = RegExp(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/);

		if (regIsoDate.test(clerVal)) return getDateFormIso({ isoDate: clerVal });

		if (RegExp(/^\d{4}-\d{2}-\d{2}$/).test(clerVal)) return new Date(clerVal);

		const allowedFormats2: boolean[] = [
			RegExp(/^\d{2}\/\d{2}\/\d{4}$/).test(clerVal),
			RegExp(/^\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}$/).test(clerVal)
		];
		const splitSpace = clerVal.split(' ');
		if (allowedFormats2.some((val) => val) && splitSpace.length === 1) {
			const splitDate = splitSpace[0].split('/');

			return new Date(+splitDate[2], +splitDate[1] - 1, +splitDate[0], 0, 0, 0);
		}
		if (allowedFormats2.some((val) => val) && splitSpace.length === 2) {
			const splitDate = splitSpace[0].split('/');
			const splitTime = splitSpace[1].split(':');

			return new Date(
				+splitDate[2],
				+splitDate[1] - 1,
				+splitDate[0],
				+splitTime[0],
				+splitTime[1],
				+splitTime[2]
			);
		}

		throw Error('Format date invalid!');
	} catch (error) {
		if (error instanceof Error) {
			throw error;
		}

		throw new Error(`${error}`);
	}
};

/**
 *
 * @param p
 * @returns
 */
export const getIsoFormDate = (p: { date: Date }) => {
	const dateUTC = new Date(p.date.toLocaleString('en-US', { timeZone: 'UTC' }));

	const dff = p.date.getTime() - dateUTC.getTime();

	return new Date(p.date.getTime() + dff).toISOString();
};

/**
 *
 * @param p
 * @returns
 */
export const getDateFormIso = (p: { isoDate: string }) => {
	try {
		const sourceDate = new Date(p.isoDate);

		if (!Number.isNaN(sourceDate.getTime()) && sourceDate.toISOString() !== p.isoDate) {
			throw new Error('Paremeter are not ISO format dates!');
		}

		return new Date(sourceDate.toLocaleString('en-US', { timeZone: 'UTC' }));
	} catch (err) {
		throw new Error(err as string);
	}
};

const rrr = () => {
	moment('');
};
