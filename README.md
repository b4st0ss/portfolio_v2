# Diogo Bastos — Portfolio v2

An adaptation and redesign of my previous portfolio, rebuilt in React and styled with Tailwind CSS v4. The new visual identity is based on a custom layout I designed in Figma (**Portfólio white**) and brought to life with the help of Codex.

## Run locally

```bash
npm install
npm run dev
```

Open the Local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Features

- Full-screen blue hero with a transparent portrait, outlined typography and a coordinated entrance after the signature.
- Education and a draggable certificate carousel, with automatic issuer filters, hover-to-pause and reduced-motion support.
- Alternating project layouts with reversible scroll reveals, one-second screenshot slideshows and NandoApp's development status.
- Contact panel with email links and the existing contact form.
- Smooth transitions when leaving or returning to the hero, followed by free scrolling through the remaining content.
- Responsive navigation, keyboard controls and locally hosted fonts.

## Structure

- `src/App.jsx`: intro state and page composition.
- `src/components/HeroSection.jsx`: responsive full-screen hero, navigation and entrance animation.
- `src/components/ScrollSection.jsx`: section spacing and scroll reveals.
- `src/hooks/useHeroScroll.js`: hero-only scroll transitions, with reduced-motion support.
- `src/components/ExperienceSection.jsx`: education and issuer filters.
- `src/components/CertificateCarousel.jsx` and `src/hooks/useCertificateCarousel.js`: interactive certificate cards and autoplay.
- `src/components/ProjectsSection.jsx` and `ProjectCard.jsx`: projects and scroll-driven reveals.
- `src/components/ProjectGallery.jsx`: automatic screenshot slideshows, advancing every second while visible.
- `src/components/ContactPanel.jsx` and `Contact.jsx`: contact panel and form.
- `src/data/`: existing project, education and certificate data.
- `src/assets/fonts/`: fonts and their OFL licenses.
- `src/index.css`: Tailwind theme tokens, responsive variants, font faces and shared base styles.

Built with React, Vite, Tailwind CSS and Framer Motion. The existing i18next resources and signature animation are retained.

## Styling

Components use Tailwind utility classes directly in JSX. Colors, fonts and page gutters are defined in the `@theme` block in `src/index.css`.

The `at-most-*` variants preserve the original inclusive responsive breakpoints (for example, `at-most-600:` applies at 600px and below). Keep their declarations in descending width order so smaller layouts take precedence.

## Adding certificates

Edit only the `certificates` array in `src/data/experience.js`. Each certificate needs:

- `id`: a unique identifier.
- `issuer`: the provider name used on the card and in the filter, such as `Cisco` or `Microsoft`.
- `title`: the certificate title.
- `period`: the year or date to display.
- `category`: the topic shown on the card, such as `Redes`, `Python` or `Cloud`.
- `link`: the URL of the certificate.

The existing `logo` field is optional. No component or translation-file changes are required when adding a certificate. Use the same issuer spelling across that provider's certificates.

For example, after obtaining a certificate from Microsoft, add an object like this and replace the example title, date and URL:

```js
{
    id: 6,
    issuer: 'Microsoft',
    title: 'Certificate title',
    period: '2026',
    category: 'Cloud',
    link: 'https://example.com/your-certificate',
}
```

With no issuer selected, every certificate is shown. Click an issuer to filter; click it again to clear the filter. Issuer buttons are generated from the data, so `Microsoft` appears automatically once its first certificate is added.
