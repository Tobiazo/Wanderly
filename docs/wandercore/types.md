# Types

## CityType

The `CityType` defines the structure of a `City` object in the GraphQL schema.

### Fields

- `name` (String): The name of the city.
- `latitude` (Float): The latitude coordinate of the city.
- `longitude` (Float): The longitude coordinate of the city.
- `inhabitants` (Int): The number of inhabitants in the city.
- `description` (String): A brief description of the city.
- `image` (String): A URL pointing to an image that represents the city.
- `countryId` (String): The ID of the country the city belongs to.
- `country` (CountryType): The country object associated with the city. Resolved via the `countryId`.
- `continent` (ContinentType): The continent object associated with the city, resolved through the city’s country.

---

### Other notes

See [queries.md](./queries.md) for query specification.