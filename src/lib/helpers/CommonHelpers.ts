import { isDefine } from './DefaultValue';

/**
 * Mendapatkan nilai perse dari nominal
 * @param value - `number` sebagian nominal
 * @param prm - `{from: number }: object` total nominal
 * @returns nilai persen sebagian nominal dari total nominal
 *
 * ### contoh penggunaan :
 * ```
 * const nominalTotal = 6000000;
 * const nominal = 600000;
 * getPersent(nominal, { from: nominalTotal });
 * /// return 10 %
 * ```
 */
export const getPersent = (value: number, prm: { from: number }) => (value / prm.from) * 100;

/**
 * Mengambil object jika nilai dari key tidak undefined atau null
 * @param p - `object`
 * @returns  `object`
 *
 * ### contoh penggunaan :
 * ```
 * getIsDefineSchema({ nama: 'doni' });
 * /// return { nama: 'doni' }
 *
 * getIsDefineSchema({ nama: null });
 * /// return {}
 *
 * const firsName = 'rudi';
 * const lastName = 'hartono';
 * getIsDefineSchema({ firsName, lastName });
 * /// return { firsName: 'rudi', lastName: 'hartono' }
 * ```
 */
export const getIsDefineSchema = (p: { [key: string]: any }) => {
	let scheme: any[] = [];

	const keys = Object.keys(p);
	const values = Object.values(p);

	for (const key in keys) {
		const idx: number = +key;

		if (!isDefine(values[idx])) continue;

		scheme = [...scheme, ...[[keys[idx], values[idx]]]];
	}

	return Object.fromEntries(scheme);
};

export const scrollIntoView = async (p: { elementId: string; isFocus?: boolean }) => {
	const elm: HTMLElement | null = document.querySelector(p.elementId);

	if (!elm) return;

	elm.scrollIntoView({ behavior: 'smooth', block: 'center' });

	if (p?.isFocus ?? false) elm.focus({ preventScroll: true });
};

export const lockScroll = () => {
	const x = window.scrollX;
	const y = window.scrollY;
	window.onscroll = () => window.scroll(x, y);
};

export const unLockScroll = () => (window.onscroll = null);

export const toTopScroll = (p: { scrollPoint: number }) =>
	window.scroll({
		top: p.scrollPoint,
		behavior: 'smooth'
	});

export const scrollIntoPoint = (p: { fieldName: string; gaintPoin?: number }) => {
	const elmId = `#${p.fieldName}`;
	const elm = document.querySelector(elmId);

	if (!elm) return;

	const gaint: number = p?.gaintPoin ?? 0;
	const pointY = elm.getBoundingClientRect().top - gaint + window.scrollY;

	toTopScroll({ scrollPoint: pointY });
};

export const dispatch = (type: string, detail?: any) => {
	$host().dispatchEvent(new CustomEvent(type, { detail }));
};

export const findFieldError = (p: { scheme: { [key: string]: any } }) => {
	const entries = Object.entries(p.scheme);
	const findEntrieError = entries.find((val) => val[1]?.isError ?? false);
	if (findEntrieError) return findEntrieError[1];
};