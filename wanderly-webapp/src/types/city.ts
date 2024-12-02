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

export interface GetCitiesResponse {
  data: {
    cities: {
      cities: City[] | null;
      filters: Filters;
      amount: number;
    };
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
    cities: {
      cities: MinimalCity[] | null;
    };
  };
  errors?: {
    message: string;
  }[];
}

export interface Filters {
  continents?: ContinentFilter[];
}

export interface ContinentFilter {
  continentId: string;
  count: number;
}
