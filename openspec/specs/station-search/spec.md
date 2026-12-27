# station-search Specification

## Purpose

Finding a NOAA tide station by name from the home page and opening it.

## Requirements

### Requirement: Search by name
The home page SHALL list up to 50 NOAA tide-prediction stations whose name and state contain every typed word, ignoring case, or whose id equals the input.

#### Scenario: Partial words
- **WHEN** a visitor types `san fran`
- **THEN** the San Francisco stations are listed with their state

#### Scenario: Punctuation
- **WHEN** the input contains characters such as `(`
- **THEN** they are matched as plain text

### Requirement: Open a station
Submitting the search SHALL open the picked station, or else the one whose label equals the input, or else the only match.

#### Scenario: Picked from the list
- **WHEN** a visitor picks a station and submits
- **THEN** that station's tide view opens

#### Scenario: No single station
- **WHEN** a visitor submits input that does not identify one station
- **THEN** the message "Pick a station from the list" is shown

#### Scenario: No match
- **WHEN** a visitor submits input that matches no station
- **THEN** the message "No stations match that search" is shown

### Requirement: Sample stations
When the station list cannot be loaded, the home page SHALL offer a few sample stations and say that they are sample data.

#### Scenario: NOAA unavailable
- **WHEN** the station list request fails
- **THEN** the sample stations can be searched, and a note names them
