import { render, screen } from '@testing-library/react';
import { App } from './App';

jest.mock('./services/getLedConfig', () => ({
  getLedConfig: jest.fn().mockImplementation(() => Promise.resolve({ ledTypes: [] })),
  clearLedConfigCache: jest.fn(),
}));

describe('App Component', () => {
  test('renders LED Configurator header', () => {
    render(<App />);
    expect(screen.getByText(/LED Configurator/i)).toBeInTheDocument();
  });
});
