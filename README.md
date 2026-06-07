# Pokemon Location Scraper

This program scrapes pokemon location data from https://pokemondb.net/location#tab=loc-galar

Usage:
```shell
node scrape-galar.js
```

The data is formatted in the following shape:

```js
const pokemonByLocation = {
  "Route 1": [
    { name: 'Skwovet', games: ['sw', 'sh'], weatherTypes: ['Thunderstorm', 'Intense Sun'], encounterMethods: ['Walking', 'Shaking Trees'] },
    { name: 'Blipbug', games: ['sw', 'sh'], weatherTypes: ['All Weather'], encounterMethods: ['Walking - Overworld'] },
  ],
  "Route 2": [
    ...
  ],
};
```
