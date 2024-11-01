export type City = {
  name: string;
  latitude: number;
  longitude: number;
  innhabitants: number;
  description: string;
  image: string;
  country: {
    name: string;
    isocode: string;
    continent: {
      name: string;
    };
  };
};

export type MinimalCity = {
  name: string;
  latitude: number;
  longitude: number;
};
