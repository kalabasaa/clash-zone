# Project Structure

This document describes the directory and file organization of ClashZone. It serves as a reference for locating application code, reusable components, data files, stylesheets, static assets, and project documentation.

## Root Directory

The root directory contains project configuration files, development utilities, documentation, and the application folders.

| File or Folder | Purpose |
|---|---|
| `docs/` | Project documentation. |
| `public/` | Static assets served directly by the website. |
| `src/` | React application source code. |
| `.gitignore` | Specifies files and folders excluded from Git. |
| `eslint.config.js` | ESLint configuration. |
| `index.html` | Main HTML document and application entry point. |
| `package.json` | Project metadata, dependencies, and scripts. |
| `package-lock.json` | Records the installed dependency versions. |
| `vite.config.js` | Vite configuration. |
| `vercel.json` | Vercel deployment configuration. |
| `banner-tree.txt` | Saved directory tree output. |
| `public-tree.txt` | Saved public directory tree output. |


## Documentation

```text
docs/
├── ARCHITECTURE.md
├── ASSETS-SOURCE.md
├── PROJECT-OVERVIEW.md
└── PROJECT-STRUCTURE.md
```

Contains the project's documentation:

- `PROJECT-OVERVIEW.md` - Project introduction, purpose, goals, and scope.
- `ASSETS-SOURCE.md` - External data sources, image resources, fonts, icons, and licensing information.
- `PROJECT-STRUCTURE.md` - Directory and file organization.
- `ARCHITECTURE.md` - Application organization and component responsibilities.

## Public Directory

The `public/` directory contains static resources that can be referenced directly by the application.

```text
public/
├── assets/
├── favicon/
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── apple-touch-icon.png
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon.ico
│   └── site.webmanifest
├── imgs/
│   ├── banners/
│   │   └── header_banner/
│   ├── bases/
│   ├── characters/
│   ├── bg.webp
│   ├── dev.webp
│   └── fg.webp
└── logo/
    └── logo.webp
```

| Directory | Purpose |
|---|---|
| `assets/` | Locally organized Clash of Clans game images. |
| `favicon/` | Browser icons and web manifest. |
| `imgs/` | Website imagery, backgrounds, banners, bases, and character images. |
| `logo/` | ClashZone logo and branding. |

## Source Directory

The `src/` directory contains the React and TypeScript application code.

### Components

```text
src/components/
├── cards/
│   ├── BaseCard.tsx
│   ├── IconCard.tsx
│   └── LeagueCard.tsx
├── common/
│   ├── Button.tsx
│   ├── PageHero.tsx
│   ├── Pagination.tsx
│   ├── PhotoBand.tsx
│   ├── SectionDivider.tsx
│   ├── SocialIcons.tsx
│   ├── SortButton.tsx
│   └── TechIcons.tsx
├── details/
│   ├── Details.tsx
│   ├── DetailsPanel.tsx
│   ├── DetailsTab.tsx
│   ├── DetailsTabs.tsx
│   ├── LevelSelector.tsx
│   └── Stats.tsx
├── layout/
│   └── ExploreLayout.tsx
├── search/
│   ├── GameCard.tsx
│   ├── GameList.tsx
│   ├── HomeSearch.tsx
│   ├── SearchBar.tsx
│   ├── SearchFilters.tsx
│   ├── SearchPanel.tsx
│   └── SearchPannel.tsx
└── utils/
    ├── Disclaimer.tsx
    ├── ErrorPage.tsx
    ├── Footer.tsx
    ├── Navigation.tsx
    └── ScrollManager.tsx
```

Components are grouped according to their primary responsibilities:

- `cards/` - Card components for presenting different types of content.
- `common/` - Reusable interface elements and visual components.
- `details/` - Selected game item information, tabs, level selection, and statistics.
- `layout/` - Shared page layouts.
- `search/` - Search controls, filters, lists, and game item browsing components.
- `utils/` - Shared application elements and utilities.

### Data

```text
src/data/
├── exploreIcons.ts
├── gamedata.json
├── gameData.ts
├── guidesData.ts
└── legalContent.ts
```

Contains the project's game-related and page-specific data files.

- `exploreIcons.ts` - Icons used by exploration interfaces.
- `gamedata.json` - Local game data.
- `gameData.ts` - Game data module.
- `guidesData.ts` - Guides page content.
- `legalContent.ts` - Legal and policy content.

### Helpers

```text
src/helpers/
└── imagePaths.ts
```

Contains supporting helper modules, including image path references.

### Pages

```text
src/pages/
├── About.tsx
├── Army.tsx
├── Credits.tsx
├── Guides.tsx
├── Home.tsx
└── Structures.tsx
```

Contains the six main application pages:

- `Home.tsx`
- `Army.tsx`
- `Structures.tsx`
- `Guides.tsx`
- `About.tsx`
- `Credits.tsx`

### Routes

```text
src/routes/
└── AppRoutes.tsx
```

Contains the application's route definitions.

### Styles

```text
src/styles/
├── about.css
├── app.css
├── common.css
├── credits.css
├── error.css
├── explore.css
├── footer.css
├── guides.css
├── home.css
├── nav.css
└── root.css
```

Contains the CSS stylesheets used by the application.

- `root.css`, `app.css`, and `common.css` - Root, application-wide, and shared styles.
- `home.css`, `guides.css`, `about.css`, and `credits.css` - Page-specific styles.
- `explore.css` - Exploration interface styles.
- `nav.css` and `footer.css` - Navigation and footer styles.
- `error.css` - Error page styles.

## Application Entry Files

The application entry files are located directly inside `src/`.

| File | Purpose |
|---|---|
| `main.tsx` | React application entry point. |
| `App.tsx` | Main application component. |

These files connect the application setup with its main component and routing structure.

## Development Guidelines

When working with the project structure:

1. Place new files in the directory that matches their responsibility.
2. Reuse existing components when they already serve the required purpose.
3. Keep game data and page content organized inside `src/data/`.
4. Keep supporting image path logic inside `src/helpers/`.
5. Store application stylesheets inside `src/styles/`.
6. Keep static resources organized under the appropriate `public/` directories.
7. Update this document when files or directories are added, removed, or reorganized.