import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./services/getPriceList', () => ({
  getPriceList: jest.fn().mockImplementation(() => Promise.resolve({ rgb: 45, warm: 35, cold: 25 })),
  clearPriceListCache: jest.fn(),
}));

describe('App Component', () => {
  test('renders LED Configurator header', () => {
    render(<App />);
    expect(screen.getByText(/LED Configurator/i)).toBeInTheDocument();
  });
});
