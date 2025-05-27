import type { Content, ContentTable, TableCell, TDocumentDefinitions } from 'pdfmake/interfaces';
import { isEmptyTo } from '$lib/helpers/DefaultValue';
import type { DailyActivityType, TimesheetType } from '$lib/types/TimesheetType';

export const setToTemplate = (data: string): TDocumentDefinitions => {
	const dt: TimesheetType = JSON.parse(data);

	return {
		pageSize: 'A4',
		pageMargins: [14, 30, 14, 20],
		content: [setHeaderPage(), setTimesheet(dt)],
		defaultStyle: {
			font: 'Roboto',
			fontSize: 9,
			color: '#000',
			lineHeight: 1
		},
		styles: {
			textBold: { bold: true }
		}
	};
};

const setHeaderPage = (): Content => [
	{
		image: isEmptyTo('', { defValue: 'src/assets/avows_logo.png' }),
		width: 130,
		height: 27
	},
	{
		text: 'Professional Services - Timesheet',
		alignment: 'center',
		style: 'textBold',
		marginBottom: 5
	}
];

const setTimesheet = (dt: TimesheetType): ContentTable => ({
	table: {
		widths: ['*', '*', '*', '*', '*', '*', 10, '*', 10, '*', 10],
		body: [
			...setHeaderTable(),
			...setDailyActivity(dt?.dailyActivity ?? []),
			...setDailyCalculation(),
			...setApproval()
		]
	}
});

const setHeaderTable = (): TableCell[][] => [
	[
		{ text: 'Name of Project' },
		{ text: 'Location' },
		{ text: 'Nama:', colSpan: 3, rowSpan: 2 },
		{},
		{},
		{ text: '', rowSpan: 2 },
		{ text: 'Periode:', rowSpan: 2, colSpan: 5 },
		{},
		{},
		{},
		{}
	],
	[
		{ text: 'PT. Bank Raya Indonesia Tbk' },
		{ text: 'Jl. Gatot Subroto No.177A RT009/01, Menteng Dalam, Tebet, Jakarta' },
		{},
		{},
		{},
		{},
		{},
		{},
		{},
		{},
		{}
	],
	[
		{ text: 'Date', rowSpan: 2 },
		{ text: 'Working Hour' },
		{ text: 'Overtime' },
		{ text: 'Total Hour', rowSpan: 2 },
		{ text: 'Total OT', rowSpan: 2 },
		{ text: 'Status', rowSpan: 2 },
		{ text: 'Activity/Remark', rowSpan: 2, colSpan: 5 },
		{},
		{},
		{},
		{}
	],
	[{}, { text: 'Start - End' }, { text: 'Start - End' }, {}, {}, {}, {}, {}, {}, {}, {}]
];

const setDailyActivity = (dt: DailyActivityType[]): TableCell[][] => {
	const activity: TableCell[][] = dt.map((val) => [
		{ text: val.tanggal },
		{},
		{},
		{},
		{},
		{},
		{ text: val.activity, colSpan: 5 },
		{},
		{},
		{},
		{}
	]);

	return [...activity];
};

const setDailyCalculation = (): TableCell[][] => {
	return [
		[
			{ text: 'Total Hours', colSpan: 3 },
			{},
			{},
			{},
			{ text: '0:0' },
			{ text: 'Pernyataan Pegawai', rowSpan: 5, colSpan: 6 },
			{},
			{},
			{},
			{},
			{}
		],
		[{ text: 'Hari Kerja:', colSpan: 5 }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
		[{ text: 'a. Jumlah hari kerja', colSpan: 4 }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
		[{ text: 'b. Jumlah hari libur', colSpan: 4 }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
		[{ text: 'c. Jumlah hari pegawai sakit', colSpan: 4 }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
		[
			{ text: 'd. Jumlah hari pegawai cuti', colSpan: 4 },
			{},
			{},
			{},
			{},
			{ text: 'Penilaian User:', rowSpan: 5, colSpan: 6 },
			{},
			{},
			{},
			{},
			{}
		],
		[{ text: 'e. Jumlah hari pegawai alfa', colSpan: 4 }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
		[{ text: 'f. Jumlah kehadiran pegawai', colSpan: 4 }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
		[
			{ text: 'g. Persentase kehadiran karyawan (f/a)', colSpan: 4 },
			{},
			{},
			{},
			{},
			{},
			{},
			{},
			{},
			{},
			{}
		],
		[{ text: 'Jam Kerja:', colSpan: 5 }, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
		[
			{ text: 'h. Total jam kerja standar hari kerja kalender', colSpan: 4 },
			{},
			{},
			{},
			{},
			{ text: 'Sasaran & Hasil Kerja', colSpan: 2 },
			{},
			{ text: 'Kompetensi Pendukung', colSpan: 2 },
			{},
			{ text: 'Kedisiplinan', colSpan: 2 },
			{}
		],
		[
			{ text: 'i. Total kehadiran jam kerja', colSpan: 4 },
			{},
			{},
			{},
			{},
			{ text: '(4) Sangat Memuaskan' },
			{},
			{ text: '(4) Sangat Memuaskan' },
			{},
			{ text: '(4) Sangat Memuaskan' },
			{}
		],
		[
			{ text: 'j. Total kehadiran jam kerja lembur', colSpan: 4 },
			{},
			{},
			{},
			{},
			{ text: '(3) Memuaskan' },
			{},
			{ text: '(3) Memuaskan' },
			{},
			{ text: '(3) Memuaskan' },
			{}
		],
		[
			{ text: 'k. Total jam kerja (i+j)', colSpan: 4 },
			{},
			{},
			{},
			{},
			{ text: '(2) Tidak Memuaskan' },
			{},
			{ text: '(2) Tidak Memuaskan' },
			{},
			{ text: '(2) Tidak Memuaskan' },
			{}
		],
		[
			{ text: 'l. Persentase jam kehadiran (k/h)', colSpan: 4 },
			{},
			{},
			{},
			{},
			{ text: '(1) Sangat Tidak Memuaskan' },
			{},
			{ text: '(1) Sangat Tidak Memuaskan' },
			{},
			{ text: '(1) Sangat Tidak Memuaskan' },
			{}
		]
	];
};

const setApproval = (): TableCell[][] => {
	return [
		[
			{ text: 'Date' },
			{ text: 'Tanda Tangan', colSpan: 4 },
			{},
			{},
			{},
			{ text: 'Disetujui oleh', colSpan: 6 },
			{},
			{},
			{},
			{},
			{}
		],
		[
			{ text: 'Tanggal Collect:', colSpan: 2 },
			{},
			{ text: 'Penerima:', colSpan: 3 },
			{},
			{},
			{ text: 'Tepat Waktu:', colSpan: 3 },
			{},
			{},
			{ text: 'Input Atrium:', colSpan: 3 },
			{},
			{}
		]
	];
};
