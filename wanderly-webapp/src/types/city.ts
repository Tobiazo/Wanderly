export type City = {
  name: string;
  latitude: number;
  longitude: number;
  inhabitants: number;
  description: string;
  image: string;
  country: {
    name: string;
    isocode: string;
    continentId: string;
  };
};

export type MinimalCity = {
  name: string;
  latitude: number;
  longitude: number;
  image: string;
};
