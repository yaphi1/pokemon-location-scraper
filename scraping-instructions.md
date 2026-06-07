## Scraping instructions

Write a nodejs puppeteer script to scrape the links on https://pokemondb.net/location#tab=loc-galar to get a list of pokemon by location within Galar.
The location links can be found with `document.querySelectorAll('#loc-galar a[href]')`.
Parallelize as much as possible.

Format the data in the following shape:

```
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

Context:
- On each location page, the data rows are in  `<tr>`  elements.
- The pokemon names are in elements with the selector `.ent-name`.
- If a given row has an element with `.cell-loc-game-Sw8`, then `'sw'` can be added to the games array for that row.
- If a given row has an element with `.cell-loc-game-Sh8`, then `'sh'` can be added to the games array for that row.
- A pokemon should only appear once per location. If a pokemon is already present in a given location, add information in the `weatherTypes` and `encounterMethods` arrays in that pokemon's existing entry instead of making a new entry.
- To get a weatherType for a given pokemon, start from the current `.ent-name` element and use `element.closest('tbody').querySelector('.cell-loc-status')`.
- To get an encounterMethod for a given pokemon, start from the current `.ent-name` element and use `element.closest('.resp-scroll').previousElementSibling.previousElementSibling`.
