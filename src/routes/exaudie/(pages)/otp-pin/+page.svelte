<script lang="ts">
	import type { ContentConfirmType } from '$lib/types/ContentConfirmType';
	import type { SubmitFunction } from './$types';
	import { enhance } from '$app/forms';
	import { parseErrorMsg, setContentConfirm } from '$lib/helpers/ContentConfirmHelpers';
	import ErrorMessageField from '$lib/components/ErrorMessageField.svelte';
	import LoadingDialog from '$lib/components/loading/LoadingDialog.svelte';
	import Timer from '$lib/components/timer/Timer.svelte';
	import TimerHelper from '$lib/components/timer/TimerHelper';
	import OtpPin from './(components)/OtpPin.svelte';

	let confirmOtpSubmit: HTMLFormElement;
	let isErrorOtp: boolean = $state(false);
	let isLoading: boolean = $state(false);
	let isResend: boolean = $state(false);
	let otpValue: string[] = $state([]);
	let contentConfirm: ContentConfirmType = $state(setContentConfirm());

	let timerHelper: TimerHelper = new TimerHelper().setDuration({ second: 10 }).run();
	timerHelper.onFinish = () => (isResend = true);

	const confirmOtpEnhance: SubmitFunction = ({ formData }) => {
		isLoading = true;

		formData.append('otp', otpValue.join(''));

		return async ({ result }) => {
			isLoading = false;

			if (result.type === 'success') {
				isErrorOtp = false;
				contentConfirm = setContentConfirm();

				return;
			}

			isErrorOtp = true;
			const errMsg: string = parseErrorMsg(result);
			contentConfirm = setContentConfirm({ desc: errMsg, errMsg });
		};
	};

	const onConfirmOtp = (evn?: CustomEvent) => {
		otpValue = evn?.detail?.otpValue ?? [];
		const someAreEmpty = otpValue.some((elm) => (elm ?? '') === '');

		if (!someAreEmpty) confirmOtpSubmit.requestSubmit();
	};

	const onResend = () => {
		timerHelper.run();
		isResend = false;
	};
</script>

<form
	bind:this={confirmOtpSubmit}
	method="post"
	action="?/confirmOtp"
	use:enhance={confirmOtpEnhance}
	hidden={true}
></form>

<LoadingDialog isShow={isLoading} />

<article>
	<h4>Verifikasi OTP</h4>

	<OtpPin isError={isErrorOtp} onInput={(evn) => onConfirmOtp(evn)} />

	<div class="resend-timer">
		<button type="button" class:resend={isResend} onclick={() => (isResend ? onResend() : null)}>
			Resend Code
		</button>

		<Timer {timerHelper} />
	</div>

	<ErrorMessageField
		isError={(contentConfirm?.errMsg ?? '') !== ''}
		message={contentConfirm?.errMsg ?? ''}
	/>
</article>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	article {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1em;
	}

	.resend-timer {
		display: flex;
		gap: 0.5em;

		button {
			all: unset;

			&.resend {
				cursor: pointer;
				color: blue;
				font-weight: 700;
			}
		}
	}
</style>
