/**
 *
 * @param text menghitung jumlah karakter
 * @returns
 */

export const getCountChar = (text: string) => {
	const val = text.toLowerCase().replaceAll(' ', '');
	const countChar: { [key: string]: number } = {};

	for (const elm of val) {
		if (countChar[elm]) {
			countChar[elm]++;

			continue;
		}

		countChar[elm] = 1;
	}

	return countChar;
};

export const getMostCounter = (objSentase: { [key: string]: number }) => {
	const objArry = Object.entries(objSentase);
	const sortDesc = objArry.toSorted((a, b) => (a[1] > b[1] ? -1 : 1));
	const mostChar = sortDesc.filter((val) => val[1] === sortDesc[0][1]);

	return Object.fromEntries(mostChar);
};
