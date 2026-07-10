import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders Get started header', () => {
    render(<App />);
    expect(screen.getByText(/Get started/i)).toBeInTheDocument();
  });
});
