<script lang="ts">
	import LabelTop from '$lib/components/LabelTop.svelte';
	import GridLayoutThreeColumn from '$lib/components/layout-style/GridLayoutColumn.svelte';
	import SvelteIcon from '$lib/images/svelte-logo.svg';
</script>

<GridLayoutThreeColumn>
	<LabelTop label="Input text">
		<input type="text" inputmode="text" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input number">
		<input type="number" inputmode="numeric" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input password">
		<input type="password" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input tel">
		<input type="tel" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input search">
		<input type="search" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input url">
		<input type="url" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input email">
		<input type="email" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input datetime-local">
		<input type="datetime-local" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input date">
		<input type="date" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input datetime">
		<input type="datetime" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input month">
		<input type="month" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input time">
		<input type="time" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input week">
		<input type="week" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input checkbox">
		<div class="checkbox">
			<input type="checkbox" name="checkbox" placeholder="enter some text" value="1" />
			<input type="checkbox" name="checkbox" placeholder="enter some text" value="2" />
		</div>
	</LabelTop>

	<LabelTop label="Input radio">
		<div class="radio">
			<input type="radio" name="radio" placeholder="enter some text" />
			<input type="radio" name="radio" placeholder="enter some text" />
		</div>
	</LabelTop>

	<LabelTop label="Input button">
		<input type="button" placeholder="enter some text" value="button" />
	</LabelTop>

	<LabelTop label="Input submit">
		<input type="submit" placeholder="enter some text" value="submit" />
	</LabelTop>

	<LabelTop label="Input reset">
		<input type="reset" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input color">
		<input type="color" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input file">
		<input type="file" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input range">
		<input type="range" placeholder="enter some text" />
	</LabelTop>

	<LabelTop label="Input image">
		<input type="image" placeholder="enter some text" alt="image" src={SvelteIcon} height="24px" />
	</LabelTop>

	<LabelTop label="Input hidden">
		<input type="hidden" placeholder="enter some text" />
	</LabelTop>
</GridLayoutThreeColumn>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.checkbox,
	.radio {
		display: flex;
		gap: 16px;
		border: 1px solid slategray;
		padding: 4px;
	}
</style>
