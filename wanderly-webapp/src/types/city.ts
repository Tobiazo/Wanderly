export type City = {
  name: string;
  latitude: number;
  longitude: number;
  innhabitants: number;
  description: string;
  image: string;
  country: {
    name: string;
  };
  continent: {
    name: string;
  };
};
