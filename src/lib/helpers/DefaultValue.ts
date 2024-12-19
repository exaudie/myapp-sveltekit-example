/* eslint-disable @typescript-eslint/no-explicit-any */

export const getIsNumber = (value: any, prm?: { defValue?: any }) => {
	if (typeof value !== 'string') return prm?.defValue ?? null;

	const valueNumb = Number(value);

	if (isNaN(valueNumb) || value === '') return prm?.defValue ?? null;

	return valueNumb;
};

export const setZeroTo = (value: any, prm?: { defValue?: string }) => {
	if (typeof value !== 'string' && typeof value !== 'number') return prm?.defValue ?? '';

	const valueNumb = Number(value);

	if (isNaN(valueNumb) || valueNumb === 0) return prm?.defValue ?? '';

	return `${valueNumb}`;
};

export const isEmptyTo = (value: any, prm?: { defValue?: string }) => {
	if (typeof value !== 'string') return prm?.defValue ?? '';

	const newVal = value.trim();

	if (['', null, undefined].includes(newVal)) return prm?.defValue ?? '';

	return `${newVal}`;
};

export const isDefine = (value: any) => {
	return !(value === null || value === undefined);
};

export const getIsDefine = (value: any) => {
	if (isDefine(value)) return value;

	return null;
};
