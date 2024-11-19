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
    continentId: string;
  };
};

export type MinimalCity = {
  name: string;
  latitude: number;
  longitude: number;
  image: string;
};

export interface GetCitiesResponse {
  data: {
    cities: City[] | null;
  };
  errors?: {
    message: string;
  }[];
}

export interface GetCityResponse {
  data: {
    city: City | null;
  };
  errors?: {
    message: string;
  }[];
}

export interface GetAllCitiesResponse {
  data: {
    cities: MinimalCity[] | null;
  };
  errors?: {
    message: string;
  }[];
}
