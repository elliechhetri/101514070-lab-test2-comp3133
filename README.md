# 101491601-lab-test2-comp3133

## Harry Potter Characters Angular Application
**COMP 3133 – Lab Test 2 | Test Version 2b**

A fully functional Angular 21 application that fetches and displays Harry Potter character data from the [HP API](https://hp-api.onrender.com/).

---

## Features Implemented

- **CharacterList Component** — Displays all Harry Potter characters in a responsive grid with name, house, image, and species. Includes a live search bar (filters by name or house) using Angular Signals + `computed()`.
- **CharacterFilter Component** — Dropdown to filter characters by Hogwarts house (Gryffindor, Slytherin, Hufflepuff, Ravenclaw). Fetches from the house-specific API endpoint.
- **CharacterDetails Component** — Full detail view of a selected character including name, species, house, wizard status, ancestry, wand details (wood/core/length), actor, patronus, and alive status. Uses `@Input()` and route parameters.
- **HarryPotterService** — Centralized Angular service using `HttpClient` to fetch all characters, by house, and by ID. Uses Angular `signal()` for loading state and selected character caching.
- **Character Interface/Model** — TypeScript interface defining the full structure of a character object including nested `Wand` interface.
- **Angular Material** — Used throughout for `MatCard`, `MatToolbar`, `MatSpinner`, `MatSelect`, `MatFormField`, `MatChip`, `MatIcon`, `MatButton`, `MatDivider`.
- **Angular Template Syntax** — Uses `@for`, `@if`, `@switch` (new control flow), `signal()`, `computed()`, `ReactiveFormsModule`, `FormControl`.

---

## Screenshots

### Character List
> Displays all HP characters in a dark-themed grid. Search bar filters by name or house in real-time.

### Characters By House (Filter)
> Dropdown to select a house; the grid updates to show only that house's members.

### Character Details
> Full detail view with image, wand info, status chips, and character metadata.

---

## Tech Stack

- **Angular 21** (standalone components)
- **Angular Material** (UI component library)
- **RxJS** (Observables for HTTP)
- **Angular Signals** (state management)
- **TypeScript** (strict typing with interfaces)
- **HP API**: https://hp-api.onrender.com/

---

## API Endpoints Used

| Purpose | Endpoint |
|---|---|
| All characters | `GET /api/characters` |
| Characters by house | `GET /api/characters/house/:house` |
| Character by ID | `GET /api/character/:id` |

---

## How to Run the Project

### Prerequisites
- Node.js >= 18
- npm >= 9
- Angular CLI: `npm install -g @angular/cli`

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/101491601-lab-test2-comp3133.git

# 2. Navigate into the project
cd 101491601-lab-test2-comp3133

# 3. Install dependencies
npm install

# 4. Run the development server
ng serve

# 5. Open in browser
# Navigate to http://localhost:4200
```

### Build for Production

```bash
ng build
```

The build output will be in `dist/101491601-lab-test2-comp3133/`.

---

## Folder Structure

```
src/app/
├── components/
│   ├── characterlist/         # All characters grid + search
│   ├── characterfilter/       # Filter by house dropdown
│   └── characterdetails/      # Single character detail view
├── models/
│   └── character.model.ts     # Character & Wand TypeScript interfaces
├── services/
│   └── harry-potter.ts        # HttpClient service + signals
├── app.routes.ts              # Routing configuration
├── app.config.ts              # App providers (HttpClient, Router, Animations)
├── app.ts                     # Root component with toolbar
└── app.html                   # Root template with router-outlet
```

---

## Deployment

Deployed on Vercel: **[YOUR_VERCEL_URL]**

---

*Submitted by: Student ID 101491601 | COMP 3133 Full Stack Development II*
