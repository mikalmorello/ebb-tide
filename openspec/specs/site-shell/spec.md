# site-shell Specification

## Purpose

Routing, direct links and deployment of the static site.

## Requirements

### Requirement: Direct links open
`/tide/<station id>` SHALL open that station when loaded directly, and `/tide` SHALL go to the home page.

#### Scenario: Reloading a station
- **WHEN** a visitor reloads a station page under the site's base address
- **THEN** the same station is shown

### Requirement: Way back to search
The logo and search icon at the top of a station page SHALL lead to the home page.

#### Scenario: Another station
- **WHEN** a visitor selects the search icon on a station page
- **THEN** the home page opens, where another station can be searched

### Requirement: Movable base address
The site SHALL take its base address from a single build setting.

#### Scenario: Custom domain
- **WHEN** the Pages configuration changes to a custom domain and the site is redeployed
- **THEN** pages and assets load without any code change

### Requirement: Automated build and deploy
The site SHALL be tested and built on pull requests, and deployed to GitHub Pages on every push to `master`.

#### Scenario: Push to master
- **WHEN** a commit reaches `master` and its tests and build pass
- **THEN** GitHub Pages serves the new build

### Requirement: Contact form
The site SHALL have a Contact link that opens the shared form (`public/contact-form.js`, kept the same on every site). Messages go through Formspree, and the inbox address SHALL NOT be in the code.

#### Scenario: Message not sent
- **WHEN** Formspree cannot be reached or refuses the message
- **THEN** the visitor is asked to try again, and what they wrote is kept
