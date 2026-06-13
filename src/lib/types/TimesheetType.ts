export type TimesheetType = {
	dailyActivity?: DailyActivityType[];
};

export type DailyActivityType = {
	tanggal?: string;
	activity?: string;
};
