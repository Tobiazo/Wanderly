import { City } from './city';

export type User = {
  id: string;
  username: string;
  wantToVisitCity: City[];
  visitedCity: City[];
};

export interface UserResponse {
  data: {
    user: User | null;
  };
  errors?: {
    message: string;
  }[];
}
