import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

// Числа генерируются случайно, поэтому проверяется соответствие знака и видимости.
const cells = (container) =>
  Array.from(container.querySelectorAll('div')).filter((el) => /^-?\d+$/.test(el.textContent) && el.children.length === 0);

const expectVisible = (container, isVisible) => {
  cells(container).forEach((cell) => {
    const hidden = cell.className.includes('divNone');
    expect(hidden).toBe(!isVisible(Number(cell.textContent)));
  });
};

test('рисует матрицу 13 x 13, все ячейки видны', () => {
  const { container } = render(<App />);
  expect(cells(container)).toHaveLength(169);
  expectVisible(container, () => true);
});

test('кнопки оставляют положительные, отрицательные или все числа', () => {
  const { container } = render(<App />);

  fireEvent.click(screen.getByText('Filter > 0'));
  expectVisible(container, (n) => n > 0);

  fireEvent.click(screen.getByText('Filter < 0'));
  expectVisible(container, (n) => n < 0);

  fireEvent.click(screen.getByText('All'));
  expectVisible(container, () => true);
});
