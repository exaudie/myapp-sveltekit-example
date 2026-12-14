import type { LayoutServerLoad } from './$types';
import { building } from '$app/env';

export const load: LayoutServerLoad = () => {
	return { building };
};
