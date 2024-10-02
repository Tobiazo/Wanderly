import { useState, useEffect } from "react";
import Papa from "papaparse";

// Define the structure of the data coming from the CSV file
interface CityData {
  city: string;
  country: string;
  population: string;
  capital: string;
  [key: string]: string; // In case there are more fields
}

// This will read and parse the CSV file
const parseCsvData = async (csvFilePath: string): Promise<CityData[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(csvFilePath, {
      download: true, // Enables downloading the file from a URL
      header: true, // Treats the first row as headers
      complete: (results) => {
        resolve(results.data as CountryData[]);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

// Mock API component
const useMockApi = (csvFilePath: string) => {
  const [data, setData] = useState<CountryData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Fetch and parse CSV data when component mounts
    const fetchData = async () => {
      try {
        const csvData = await parseCsvData(csvFilePath);
        setData(csvData);
      } catch (err) {
        setError(`Failed to load data: ${err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [csvFilePath]);

  // Mock API functions to get data
  const getAllCountries = (): CountryData[] => {
    return data;
  };

  const getCountryByName = (countryName: string): CountryData | undefined => {
    return data.find((country) => country.country.toLowerCase() === countryName.toLowerCase());
  };

  const getTopNCountriesByPopulation = (n: number): CountryData[] => {
    return [...data]
      .sort((a, b) => parseInt(b.population) - parseInt(a.population)) // Sort by population
      .slice(0, n); // Get top N countries
  };

  return {
    data,
    error,
    loading,
    getAllCountries,
    getCountryByName,
    getTopNCountriesByPopulation,
  };
};

export { useMockApi };
