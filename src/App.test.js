import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Welcome message', () => {
  render(<App />);
  const linkElement = screen.getByText(/Welcome to Little Lemon/i);
  expect(linkElement).toBeInTheDocument();
});