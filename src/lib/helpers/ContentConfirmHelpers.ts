import type { ActionResult } from '@sveltejs/kit';
import type { ContentConfirmType } from '$lib/types/ ContentConfirmType';

export const setContentConfirm = (p?: ContentConfirmType): ContentConfirmType => ({
	contentCode: p?.contentCode,
	confirm: p?.confirm ?? false,
	success: p?.success,
	title: p?.title ?? '',
	desc: p?.desc ?? '',
	errMsg: p?.errMsg,
	illust: p?.illust,
	primaryText: p?.primaryText,
	secondaryText: p?.secondaryText
});

export const parseErrorMsg = (result: ActionResult): string => {
	switch (result.type) {
		case 'failure':
			return result?.data?.message ?? 'failure';

		case 'error':
			return result?.error?.message ?? 'error';

		default:
			return 'Internal Server Error';
	}
};
