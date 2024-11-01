# Redux and Redux Toolkit

- **Redux** is a state management library that helps maintain the application's state in a centralized store, making it accessible across different components.
- **Redux Toolkit** is an abstraction layer that simplifies Redux logic, providing functions like createSlice and createAsyncThunk to streamline common patterns like managing actions and asynchronous operations.

## Reducers

We have four reducers, which are responsible for managing a specific slice of the application's state.

- `authReducer`: Manages authentication state, handling actions like user login, logout, and session management.
- `cityReducer`: Manages city-related state, including actions for city data retrieval or updates.
- `countryReducer`: Manages country-related state, handling data retrieval or updates for country information.
- `continentReducer`: Manages continent-related state, focusing on data and updates related to continents.

## Slices

### authSlice

Authentication functions:

- `userLoggedOut`,`userVerifySession``userUpdateWantToVisit` and`updateVisitedCity`are functions that handle user authentication.

### citySlice

Managing city-state functions:

- `fetchCities`: Fetches a paginated list of cities based on specified filters.
- `fetchAllCities`: Fetches all available cities without pagination.
- `fetchCity`Fetches detailed information about a specific city by its name.
- `filterCities`: Similar to fetchCities, but specifically designed to fetch and filter cities based on the provided parameters.

### countriesSlice

Functions managing state of countries:

- `fetchCountries`: Fetches a list countries

### continentsSlice

API functions that mangage continent-related state

- `fetchContinent`: Fetches a list of continents
