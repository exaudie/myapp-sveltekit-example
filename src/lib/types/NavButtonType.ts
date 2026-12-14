export type NavType = {
	active: number;
	items: NavItemType[];
};

export type NavItemType = {
	label: string;
	value: number;
	enabled?: boolean;
};
