# tide-view Specification

## Purpose

Showing the next tide at one station, from NOAA predictions.

## Requirements

### Requirement: Next tide
The tide view SHALL show the station name and the type, date, time and height in feet above MLLW of the first high or low tide after now.

#### Scenario: Viewing a station
- **WHEN** a visitor opens a station with predictions
- **THEN** its next tide is shown, after a loading indicator

#### Scenario: Long gap between tides
- **WHEN** the next tide is many hours away
- **THEN** it is still shown

### Requirement: Station time
Dates and times SHALL be in the station's local time, whatever the visitor's time zone.

#### Scenario: Visitor elsewhere
- **WHEN** a visitor in Tokyo opens a San Francisco station
- **THEN** the tide time and the current time are San Francisco's

### Requirement: Water level
The tide view SHALL draw the water level between the previous and next tides, in proportion to elapsed time, with the station's current time.

#### Scenario: Halfway to high tide
- **WHEN** half the time from low to high tide has passed
- **THEN** the water is drawn at 50 percent

### Requirement: Stays current
An open tide view SHALL update without being reloaded.

#### Scenario: Tide passes
- **WHEN** the shown tide time passes
- **THEN** the following tide is shown within 15 seconds

### Requirement: Missing data
The tide view SHALL say when no tide can be shown.

#### Scenario: Unknown station
- **WHEN** the station id is unknown or has no predictions
- **THEN** the message "Station does not have data, please try another location" is shown

### Requirement: Sample tides
When NOAA cannot be reached, the tide view SHALL show made-up tides and say that they are sample data.

#### Scenario: NOAA unavailable
- **WHEN** NOAA does not answer within 15 seconds, or answers with a server error
- **THEN** sample tides are shown with the note "Sample data. NOAA could not be reached."
