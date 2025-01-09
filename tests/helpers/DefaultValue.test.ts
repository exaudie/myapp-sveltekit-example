import {
	getIsDefine,
	getIsNumber,
	isDefine,
	isEmptyTo,
	setZeroTo
} from '$lib/helpers/DefaultValue';
import { describe, expect, it } from 'vitest';

describe('getIsNumber : mengambil nilai jika nilai masukan bertipe number', () => {
	it('Input "122345.23" result null', () => {
		expect(getIsNumber('122345.23')).toBe(122345.23);
	});

	it('Input "string" result null', () => {
		expect(getIsNumber('string')).toBe(null);
	});

	it('Input "1.234,2" result null', () => {
		expect(getIsNumber('1.234,2')).toBe(null);
	});

	it('Input "" result null', () => {
		expect(getIsNumber('')).toBe(null);
	});

	it('Input "{}" result null', () => {
		expect(getIsNumber({})).toBe(null);
	});

	it('Input "[]" result null', () => {
		expect(getIsNumber([])).toBe(null);
	});
});

describe('setZeroTo : cek apakah nilai text nol, jika angka real selain nol(0), maka return nilai, jika tidak maka di ganti "new value"', () => {
	it('Input "string" result "string not empty"', () => {
		expect(setZeroTo('string')).toBe('');
	});

	it('Input "0" result "string not empty"', () => {
		expect(setZeroTo('0.000', { defValue: 'nol' })).toBe('nol');
	});

	it('Input "2.0" result "string not empty"', () => {
		expect(setZeroTo('2.000', { defValue: 'nol' })).toBe('2');
	});
});

describe('isEmptyTo : cek apakah nilai text string, jika tidak maka di ganti "new value"', () => {
	it('Input "string not empty" result "string not empty"', () => {
		expect(isEmptyTo('string not empty')).toBe('string not empty');
	});

	it('Input "{ value: \'string\' }" result ""', () => {
		expect(isEmptyTo({ value: 'string' })).toBe('');
	});

	it('Input "[\'string\']" result ""', () => {
		expect(isEmptyTo(['string'])).toBe('');
	});

	it('Input undefined result ""', () => {
		expect(isEmptyTo(undefined)).toBe('');
	});

	it('Input null result ""', () => {
		expect(isEmptyTo(null)).toBe('');
	});

	it('Input "" result "-"', () => {
		expect(isEmptyTo('', { defValue: '-' })).toBe('-');
	});
});

describe('isDefine : cek apakah nilai diisi atau tidak', () => {
	it('Input "string" result true', () => {
		expect(isDefine('string')).toBe(true);
	});

	it('Input "" result true', () => {
		expect(isDefine('')).toBe(true);
	});

	it('Input undefined result true', () => {
		expect(isDefine(null)).toBe(false);
	});
});

describe('getIsDefine : cek apakah nilai diisi, maka return nilai', () => {
	it('Input "string" result string', () => {
		expect(getIsDefine('string')).toBe('string');
	});

	it('Input 123 result 123', () => {
		expect(getIsDefine(123)).toBe(123);
	});

	it('Input undefined result null', () => {
		expect(getIsDefine(undefined)).toBe(null);
	});

	it('Input "" result ""', () => {
		expect(getIsDefine("")).toBe("");
	});
});
