## Why

If NOAA is down, the app shows only an error. The owner's rule for every site is that it keeps working on labeled sample data when a service fails.

## What Changes

- The tide view shows made-up tides, with a note, when NOAA cannot be reached. An unknown station still gets the "does not have data" message.
- The home page offers six sample stations, with a note, when the station list cannot be loaded.

## Impact

- Specs: `tide-view`, `station-search`
- Code: `src/lib/noaa.js`, `src/lib/sample.js`, `src/components/SampleNote`
