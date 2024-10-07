# GraphQL Query Specification

GraphQL only uses one endpoint, /graphql.
Queries are submitted to the server using the POST method.

## Root Query: `cities`

The `cities` query allows you to retrieve a list of cities with optional filtering parameters. You can search cities based on name, geographical data, population, and other attributes.

### Arguments

- `name` (String): Optional. Filter cities by name. Uses partial match (case insensitive).
- `latitude` (Float): Optional. Filter cities by their exact latitude.
- `longitude` (Float): Optional. Filter cities by their exact longitude.
- `inhabitants` (Int): Optional. Filter cities by the exact number of inhabitants.
- `minInhabitants` (Int): Optional. Filter cities with a minimum number of inhabitants.
- `maxInhabitants` (Int): Optional. Filter cities with a maximum number of inhabitants.
- `description` (String): Optional. Filter cities by description. Uses partial match (case insensitive).
- `countryId` (String): Optional. Filter cities by the country they belong to.
- `continentId` (String): Optional. Filter cities by the continent they are located in (via country relationship).

### Example Query

```json
query {
  cities(
    name: "Paris",
    minInhabitants: 1000000,
    continentId: "Europe"
  ) {
    name
    latitude
    longitude
    inhabitants
    description
    country {
      name
    }
    continent {
      name
    }
  }
}
```



### Example Response:

```json
{
  "data": {
    "cities": [
      {
        "name": "Paris",
        "latitude": 48.8566,
        "longitude": 2.3522,
        "inhabitants": 2148000,
        "description": "Capital of France",
        "country": {
          "name": "France"
        },
        "continent": {
          "name": "Europe"
        }
      }
    ]
  }
}
```
