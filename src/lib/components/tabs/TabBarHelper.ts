import type { TabItemType } from '$lib/components/tabs/TabItemType';

/**
 * cannot implement on svelte 5(five)
 */
export default class TabBarHelper {
	private static instance: TabBarHelper;
	private active: number = 1;
	private navItems: TabItemType[] = [];

	public static getInstance = () => this.instance || (this.instance = new this());

	public setItems(prm: { navItems: TabItemType[] }): this {
		this.navItems = prm.navItems;

		return this;
	}

	public get getItems(): TabItemType[] {
		return this.navItems;
	}

	public set setActive(active: number) {
		this.active = active;
	}

	public get getActive(): number {
		return this.active;
	}
}
