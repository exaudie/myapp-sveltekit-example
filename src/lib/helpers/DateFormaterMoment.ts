export const parseToDate = (value?: string, prm?: { defValue?: string }) => {
	try {
		return dateParse(value);
	} catch (_) {
		return prm?.defValue ?? '';
	}
};

const dateParse = (value?: string) => {
	try {
		const dateValue = new Date(value ?? '');
		const dateUTC = new Date(dateValue.toLocaleString('en-US', { timeZone: 'UTC' }));

		if (isNaN(dateUTC.getTime())) throw new Error(`${dateUTC}`);

		return dateUTC;
	} catch (error) {
		if (error instanceof Error) {
			throw error;
		}

		throw new Error(`${error}`);
	}
};

export const getIsoFormDate = (p: { date: Date }) => {
	const dateUTC = new Date(p.date.toLocaleString('en-US', { timeZone: 'UTC' }));

	const dff = p.date.getTime() - dateUTC.getTime();

	return new Date(p.date.getTime() + dff).toISOString();
};

const getDateFormIso = (p: { isoDate: string }) => {
	try {
		const sourceDate = new Date(p.isoDate);
		return new Date(sourceDate.toLocaleString('en-US', { timeZone: 'UTC' }));
	} catch (err) {
		return null;
	}
};
