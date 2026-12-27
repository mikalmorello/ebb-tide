## REMOVED Requirements

### Requirement: Station list failure
**Reason**: Replaced by sample stations.

## ADDED Requirements

### Requirement: Sample stations
When the station list cannot be loaded, the home page SHALL offer a few sample stations and say that they are sample data.

#### Scenario: NOAA unavailable
- **WHEN** the station list request fails
- **THEN** the sample stations can be searched, and a note names them
