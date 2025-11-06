# Itch EU/ITA Frontend

This is a prototype frontend for Itch Pet's EU and Italian markets using Next.js 15, Tailwind CSS, next-intl for localization, and Contentful for CMS content (optional at this stage).

## Installation

1. Clone the repository.
2. Run `npm install` to install the project dependencies.
3. Create a `.env.local` file based on `.env.example` and fill in any required values such as Contentful credentials.

## Usage

To start the development server, run `npm run dev`. The app will be available at `http://localhost:3000`.

## Localization

Localized UI text is stored in `/messages/en.json` and `/messages/it.json` and loaded using `next-intl`. To use the localization, import `useTranslations` from `next-intl` and call it with the appropriate translation key.

Contentful locales are handled via the cms fields.

## Styling

Tailwind CSS v4 is configured in styles/globals.css using the new @theme API. No separate tailwind.config.js is required.

## Commands

Development: npm run dev
Build: npm run build
Production Start: npm run start
