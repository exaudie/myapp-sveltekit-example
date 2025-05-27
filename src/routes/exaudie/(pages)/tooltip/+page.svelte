<script lang="ts">
	import IconWrap from '$lib/components/IconWrap.svelte';
	import FlexLayout from '$lib/components/layout-style/FlexLayout.svelte';
	import TooltipInfo from '$lib/components/TooltipInfo.svelte';
	import TooltipInfo2 from '$lib/components/TooltipInfo2.svelte';
	import PlusIcon from '$lib/images/icon/add_icon.svg';
	import ArrowBotomIcon from '$lib/images/icon/arrow_bottom.svg';
	import CloseIcon from '$lib/images/icon/close_icon.svg';
	import DeleteIcon from '$lib/images/icon/delete_icon.svg';
	import DownloadIcon from '$lib/images/icon/download_icon.svg';
</script>

<FlexLayout class="flexi">
	<TooltipInfo text="add icon">
		<IconWrap iconSize="12px">
			<img src={PlusIcon} alt="add icon" />
		</IconWrap>
	</TooltipInfo>

	<TooltipInfo text="delete icon">
		<IconWrap iconSize="16px">
			<img src={DeleteIcon} alt="delete icon" />
		</IconWrap>
	</TooltipInfo>

	<TooltipInfo text="arrow icon">
		<IconWrap>
			<img src={ArrowBotomIcon} alt="arrow icon" />
		</IconWrap>
	</TooltipInfo>

	<TooltipInfo text="close icon">
		<IconWrap>
			<img src={CloseIcon} alt="close icon" />
		</IconWrap>
	</TooltipInfo>

	<TooltipInfo text="download icon">
		<IconWrap>
			<img src={DownloadIcon} alt="download icon" />
		</IconWrap>
	</TooltipInfo>

	<TooltipInfo2 />
</FlexLayout>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	:global(.flexi) {
		display: flex;
		gap: 32px !important;
	}
</style>
