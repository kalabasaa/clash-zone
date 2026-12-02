# Application Architecture

This document describes the organization of ClashZone's application, including its entry points, pages, reusable components, data files, helpers, styles, and static assets.

## Technology

ClashZone uses the following technologies and tools:

| Technology | Purpose |
|---|---|
| React | Building the user interface. |
| TypeScript | Application logic and type definitions. |
| Vite | Development server and build tooling. |
| CSS | Application styling. |
| `clash-of-clans-data` | Clash of Clans game data. |
| npm | Package and dependency management. |

## Application Entry

The application entry files are organized as follows:

```text
index.html
    |
    v
src/main.tsx
    |
    v
src/App.tsx
    |
    v
src/routes/AppRoutes.tsx
    |
    v
Application Pages
```

- `index.html` provides the HTML document and application mount point.
- `main.tsx` serves as the React application entry point.
- `App.tsx` contains the main application component.
- `AppRoutes.tsx` contains the application's route definitions.

## Pages

ClashZone is organized into six main pages:

| Page | File | Responsibility |
|---|---|---|
| Home | `Home.tsx` | Homepage, featured content, and village shortcuts. |
| Army | `Army.tsx` | Browse troops, heroes, equipment, pets, spells, and other army categories. |
| Structures | `Structures.tsx` | Browse buildings, defenses, traps, and walls. |
| Guides | `Guides.tsx` | Browse game references and informational topics. |
| About | `About.tsx` | Project background and developer information. |
| Credits | `Credits.tsx` | Data sources, image credits, technologies, and acknowledgments. |

## Component Organization

Components are grouped under `src/components/` according to their general responsibilities.

### Cards

Located in `components/cards/`, these components provide card-based presentations for different types of content.

- `BaseCard.tsx`
- `IconCard.tsx`
- `LeagueCard.tsx`

### Common Components

Located in `components/common/`, this directory contains reusable interface elements.

- Buttons
- Page heroes
- Pagination
- Photo bands
- Section dividers
- Social icons
- Sorting controls
- Technology icons

### Details

Located in `components/details/`, this directory contains components for presenting selected game item information.

- Details panels and tabs
- Level selection
- Statistics
- Item details

### Layout

Located in `components/layout/`, this directory contains shared page layout components.

- `ExploreLayout.tsx`

### Search

Located in `components/search/`, this directory contains components used for searching, filtering, and browsing game content.

- Game cards and lists
- Search bars
- Search filters
- Search panels
- Home search

### Utilities

Located in `components/utils/`, this directory contains shared application elements and utilities.

- Disclaimer
- Error page
- Footer
- Navigation
- Scroll manager

## Data Organization

Game-related and page-specific data files are maintained inside `src/data/`.

| File | Purpose |
|---|---|
| `gameData.ts` | Game data module. |
| `gamedata.json` | Local game data. |
| `exploreIcons.ts` | Icons used by exploration interfaces. |
| `guidesData.ts` | Guides page content. |
| `legalContent.ts` | Legal and policy content. |

The `src/helpers/` directory contains supporting modules.

- `imagePaths.ts` handles image path references.

## Routing

Route definitions are maintained in `src/routes/AppRoutes.tsx`.

This keeps the application's route configuration separate from the individual page files.

## Styling

CSS files are maintained in `src/styles/`, keeping styling separate from the main application components.

| Stylesheet | Area |
|---|---|
| `root.css` | Root-level styles. |
| `app.css` | Application-wide styles. |
| `common.css` | Shared interface styles. |
| `home.css` | Home page. |
| `explore.css` | Exploration interfaces. |
| `guides.css` | Guides page. |
| `about.css` | About page. |
| `credits.css` | Credits page. |
| `nav.css` | Navigation. |
| `footer.css` | Footer. |
| `error.css` | Error page. |

## Static Assets

Static resources are stored inside `public/`.

| Directory | Purpose |
|---|---|
| `public/assets/` | Organized game-related images. |
| `public/imgs/` | Website visuals, backgrounds, banners, and developer imagery. |
| `public/logo/` | Website logo and branding. |
| `public/favicon/` | Browser icons and favicon files. |

The `public/` directory keeps static resources separate from the application's source code.

## Architecture Principles

ClashZone's project structure follows these organizational principles:

- **Separation of responsibilities:** Pages, components, data, helpers, and styles are maintained in separate directories.
- **Component reuse:** Common interface elements can be shared across different pages.
- **Data organization:** Game and page-specific data are maintained separately from page files.
- **Shared layouts:** Reusable layouts provide a consistent structure for related browsing pages.
- **Asset organization:** Static resources are grouped separately from application source code.

## Maintenance

When making changes to the project:

1. Check whether an existing component or module already handles the required responsibility.
2. Keep files in their appropriate directories.
3. Reuse existing components when their responsibilities match.
4. Avoid unnecessary duplication of shared functionality.
5. Update this document when the project structure or significant architectural decisions change.