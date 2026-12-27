## MODIFIED Requirements

### Requirement: Missing data
The tide view SHALL say when no tide can be shown.

#### Scenario: Unknown station
- **WHEN** the station id is unknown or has no predictions
- **THEN** the message "Station does not have data, please try another location" is shown

## ADDED Requirements

### Requirement: Sample tides
When NOAA cannot be reached, the tide view SHALL show made-up tides and say that they are sample data.

#### Scenario: NOAA unavailable
- **WHEN** NOAA does not answer within 15 seconds, or answers with a server error
- **THEN** sample tides are shown with the note "Sample data. NOAA could not be reached."
