import type { Action } from 'svelte/action';

export const portal: Action<HTMLElement, string | HTMLElement | undefined> = (
	node,
	target = 'body'
) => {
	let targetNode = typeof target === 'string' ? document.querySelector(target) : target;

	if (!targetNode) return;

	targetNode.appendChild(node);

	return {
		destroy() {
			node.remove();
		}
	};
};
