# AUREX MOTORS

> A premium automotive landing page for discovering curated luxury, sports, and SUV vehicles.

![AUREX MOTORS](https://img.shields.io/badge/AUREX-MOTORS-c9a86a?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-Not%20Specified-lightgrey?style=for-the-badge)

AUREX MOTORS is a responsive, multilingual front-end experience built for a fictional premium vehicle dealership. It combines editorial automotive design with inventory filtering, detailed vehicle dialogs, favorites, testimonials, and a polished inquiry interface.

## Highlights

- Curated vehicle inventory with make, type, and price filters
- Category filters for sports, luxury, and SUV vehicles
- Expandable inventory view and empty-search states
- Accessible vehicle detail modal with specifications
- Favorites managed within the current browser session
- English, Urdu, and Spanish language support
- Right-to-left layout support for Urdu
- Responsive desktop, tablet, and mobile navigation
- Touch and keyboard-friendly testimonial carousel
- Client-side contact form validation and demo confirmation
- Scroll reveals, active navigation states, and reduced-motion support
- Accessible labels, focus states, skip-link, and semantic markup

## Tech Stack

- **HTML5** - Semantic page structure
- **CSS3** - Responsive layout, design tokens, animations, and RTL styles
- **Vanilla JavaScript** - Inventory, localization, interactions, and UI state
- **Vite** - Development server and production builds
- **Google Fonts** - Manrope, Playfair Display, and Noto Nastaliq Urdu
- **Pexels** - Remote editorial and vehicle imagery

No framework or backend is required.

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
git clone https://github.com/ARSG-cyber/Aurex-Motors.git
cd Aurex-Motors
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production output locally:

```bash
npm run preview
```

The generated site is written to the `dist/` directory.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the site for production |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
.
├── index.html       # Page structure and application markup
├── style.css        # Design system, layouts, and responsive styles
├── script.js        # Vehicle data, translations, and interactions
├── package.json     # Project metadata and npm scripts
├── package-lock.json
└── dist/            # Generated production build
```

## Key Features

### Vehicle Discovery

The inventory is defined in `script.js` and can be filtered by:

- Manufacturer
- Vehicle category
- Minimum price
- Maximum price

Category pills and search controls update the rendered inventory in real time.

### Vehicle Details

Selecting **View Details** opens an accessible modal containing:

- Vehicle image and badge
- Make and model
- Price
- Editorial description
- Year, mileage, fuel type, transmission, category, and price

Vehicle inquiries prefill the contact form with the selected make and model.

### Localization

The interface is available in:

- English
- Urdu
- Spanish

The selected language is stored in `localStorage` and restored on the next visit.

### Demo Contact Form

The contact form validates:

- Full name
- Valid email address
- Message content

It is a front-end demonstration and does not submit or persist data. No backend, email service, or database is connected.

## Customization

### Vehicle Catalog

Edit the `vehicles` array near the top of `script.js` to add or update inventory cards.

Each vehicle supports:

- Unique ID
- Make and model
- Year
- Category
- Mileage
- Fuel type
- Transmission
- Price
- Badge
- Image and alt text
- Description

### Translations

Update the `I18N` object in `script.js` to change existing translations or add another language. The language setter, document language, text direction, and stored preference are handled centrally.

### Visual Theme

The shared color palette, typography, spacing, shadows, and motion settings are defined as CSS custom properties in `style.css`.

## Accessibility

The project includes a skip link, semantic navigation and landmarks, visible focus states, ARIA labels, modal state attributes, live inventory updates, form error messaging, and reduced-motion handling.

When `prefers-reduced-motion` is enabled, reveal animations are disabled and smooth scrolling falls back to automatic scrolling.

## Deployment

Run `npm run build`, then publish the contents of `dist/` to any static hosting service, such as:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Azure Static Web Apps

## Demo Data Notice

AUREX MOTORS is a fictional brand and interface demonstration. Product vehicles, prices, testimonials, contact details, social links, and showroom information are illustrative and should be replaced before commercial use.
