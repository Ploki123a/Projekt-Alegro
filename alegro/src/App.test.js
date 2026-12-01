import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('sortuje produkty po cenie rosnaco i malejąco', () => {
  render(<App />);

  const sortSelect = screen.getByLabelText(/^sortuj:/i);

  fireEvent.change(sortSelect, { target: { value: 'asc' } });
  let productNames = screen.getAllByRole('heading', { level: 3 });
  expect(productNames[0]).toHaveTextContent('Głośnik Bluetooth');

  fireEvent.change(sortSelect, { target: { value: 'desc' } });
  productNames = screen.getAllByRole('heading', { level: 3 });
  expect(productNames[0]).toHaveTextContent('Laptop');
});

test('sortuje produkty alfabetycznie oraz wyszukuje po nazwie', () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText(/^sortuj:/i), {
    target: { value: 'nameAsc' }
  });
  let productNames = screen.getAllByRole('heading', { level: 3 });
  expect(productNames[0]).toHaveTextContent('Aparat fotograficzny');

  fireEvent.change(screen.getByLabelText(/^sortuj:/i), {
    target: { value: 'nameDesc' }
  });
  productNames = screen.getAllByRole('heading', { level: 3 });
  expect(productNames[0]).toHaveTextContent('Sportowa kurtka');

  fireEvent.change(screen.getByPlaceholderText('Czego szukasz?'), {
    target: { value: 'laptop' }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Szukaj' }));
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Laptop');
  expect(screen.queryByText('Smartfon Samsung')).not.toBeInTheDocument();
});

test('filtruje produkty wedlug kategorii i pokazuje zdjecia', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Moda' }));
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Sportowa kurtka');
  expect(screen.queryByText('Laptop')).not.toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Sportowa kurtka' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Wszystkie' }));
  expect(screen.getByText('Laptop')).toBeInTheDocument();
});
