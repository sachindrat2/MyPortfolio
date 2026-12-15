import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the hero with name and position', () => {
  render(<App />);
  expect(screen.getAllByText(/Sachindra/).length).toBeGreaterThan(0);
  expect(screen.getByText('Software Engineer')).toBeInTheDocument();
});
