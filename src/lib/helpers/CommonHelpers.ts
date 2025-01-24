export const getPersent = (value: number, prm: { from: number }) => (value / prm.from) * 100;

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