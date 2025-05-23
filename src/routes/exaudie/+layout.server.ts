import type { LayoutServerLoad } from './$types';
import { building } from '$app/environment';

export const load: LayoutServerLoad = () => {
	return { building };
};
