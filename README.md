# Diogo Bastos — Portfolio v2

A React implementation of the **Portfólio white** design in Figma.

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

- Blue hero with a transparent portrait and outlined typography over the image.
- Education and a seamless certificate carousel, with pause controls and reduced-motion support.
- Alternating project layouts, manual screenshot galleries and NandoApp's development status.
- Contact panel with email links and the existing contact form.
- Responsive navigation, keyboard controls and locally hosted fonts.

## Structure

- `src/App.jsx`: hero, navigation and page composition.
- `src/components/ExperienceSection.jsx`: education and certificates.
- `src/components/ProjectsSection.jsx` and `ProjectCard.jsx`: projects and galleries.
- `src/components/ContactPanel.jsx` and `Contact.jsx`: contact panel and form.
- `src/data/`: existing project, education and certificate data.
- `src/assets/fonts/`: fonts and their OFL licenses.

Built with React, Vite, Tailwind CSS and Framer Motion. The existing i18next resources and signature animation are retained.
