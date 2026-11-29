import { render, screen } from '@testing-library/react';
import React from 'react';
import App from '../../App';

jest.mock('../../components/MovieList', () => {
  return function MockMovieList() {
    return <div>Mock Movie List</div>;
  };
});

jest.mock('../../components/MovieDetails', () => {
  return function MockMovieDetails() {
    return <div>Mock Movie Details</div>;
  };
});

const movieHeading = process.env.FAIL_TEST ? 'WRONG_HEADING' : 'Movie List';

test('renders Movie List heading', () => {
  render(<App />);
  const linkElement = screen.getByText(movieHeading);
  expect(linkElement).toBeInTheDocument();
});
