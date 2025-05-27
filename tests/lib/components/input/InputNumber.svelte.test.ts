
import { describe, expect, it } from "vitest";

describe('Parent component with nested Child', () => {
  it('should render Parent and nested Child component', () => {
    const { getByTestId } = render(Parent);

    const parent = getByTestId('parent');
    expect(parent).toBeInTheDocument();
    expect(parent).toHaveTextContent('Parent');

    const child = getByTestId('child');
    expect(child).toBeInTheDocument();
    expect(child).toHaveTextContent('Hello from Nested');
  });
});