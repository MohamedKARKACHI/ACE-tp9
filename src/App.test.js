import { render, screen } from '@testing-library/react';
import App from './App';

test('renders account management portal', () => {
  render(<App />);
  const titleElement = screen.getByText(/Account Management Portal/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders account form component', () => {
  render(<App />);
  const formElement = screen.getByText(/Create New Account/i);
  expect(formElement).toBeInTheDocument();
});
