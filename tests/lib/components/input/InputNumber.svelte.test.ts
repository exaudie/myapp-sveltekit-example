import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import InputNumber from '$lib/components/input/InputNumber.svelte';

describe('InputNumber.svelt component with nested Child', () => {
	it('should render Parent and nested Child component', () => {
		const { queryByTestId } = render(InputNumber);

		const parent = screen.queryByTestId('parent');
		expect(parent).toBeInTheDocument();

		// const child = getByTestId('child');
		// expect(child).toBeInTheDocument();
		// expect(child).toHaveTextContent('Hello from Nested');
	});
});
