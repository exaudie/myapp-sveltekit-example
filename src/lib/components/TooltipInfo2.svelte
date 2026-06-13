<picture>
	<img
		alt="The GUI Challenges skull logo"
		width="100"
		src="https://web.dev/static/articles/building/a-tooltip-component/image/a-screenshot-an-image-a-b8c8fd8de7b7f.png?hl=id"
	/>
	<tool-tip role="tooltip" tip-position="bottom">
		The <b>GUI Challenges</b> skull logo
	</tool-tip>
</picture>

<tool-tip role="tooltip" tip-position="bottom">
	The <b>GUI Challenges</b> skull logo
</tool-tip>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		-moz-box-sizing: border-box;
		-webkit-box-sizing: border-box;
	}

	tool-tip {
		position: relative;
	}

	tool-tip::after {
		content: '';
		position: absolute;
		background-color: red;
		width: 12px;
		height: 12px;
		clip-path: polygon(0% 0%, 100% 0%, 50% 100%);
		bottom: 100%;
	}
</style>
