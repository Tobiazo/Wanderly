import { City } from './city';

export type User = {
  id: string;
  username: string;
  wantToVisitCity: City[];
  visitedCity: City[];
};
