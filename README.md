# Portfolio V2

A personal portfolio website for Shams Alqadri, designed to showcase my projects, technical skills, design process and professional development.

The website is built with React, JavaScript and Vite, with a focus on reusable components, maintainability, interactive storytelling and visual consistency.

## Live Website

**Website:** [https://shamso.me/](https://shamso.me/)

The portfolio is hosted on Netlify and connected to a custom domain.

## Key Features

- Interactive hero section with animated SVG elements.
- Horizontally scrolling project showcase.
- Reusable project cards.
- Dynamic case-study pages.
- Scroll-based case-study navigation.
- Image carousels within case studies.
- Interactive circular image gallery on the About page.
- Responsive layouts.
- Separation of project content from visual components.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based development |
| JavaScript (JSX) | Application logic and interactivity |
| Vite | Development and production build |
| React Router | Page navigation and dynamic routes |
| CSS | Custom styling, layouts and animations |
| GSAP & ScrollTrigger | Scroll-based animations |
| WebGL | Interactive circular gallery |
| SVG | Vector graphics and decorative elements |
| Oxlint | Code linting |
| Git & GitHub | Version control |
| Netlify | Hosting and deployment |

## Technical Architecture

The portfolio follows a component-based architecture. Reusable components are separated from page layouts, project content, styles and visual assets.

Project information is stored in dedicated JavaScript files, allowing content to be updated without changing the visual components.

This structure helps reduce code duplication and makes the website easier to maintain and extend.

## Project Structure

- `src/components/` — Reusable UI components and their styles.
- `src/pages/` — Home, About and Work pages.
- `src/data/` — Project information and individual case-study content.
- `src/assets/` — Images, videos, SVG graphics and supporting documents.
- `src/styles/global.css` — Shared styles, colors and typography.
- `src/App.jsx` — Application routing.
- `package.json` — Dependencies and development scripts.
- `vite.config.js` — Vite configuration.
- `netlify.toml` — Deployment and redirect configuration.

## Main Components

| Component | Responsibility |
|---|---|
| Navbar | Website navigation |
| Hero | Homepage introduction and visual identity |
| ProjectsSection | Displays the project collection |
| FeaturedProjectCard | Reusable project card |
| CaseStudy | Reusable case-study layout |
| MockupCarousel | Displays project images within case studies |
| CircularGallery | Interactive WebGL image gallery |
| ProjectImage | Project image presentation |
| Footer | Website footer |

## Application Routing

| Route | Page |
|---|---|
| `/` | Homepage and project showcase |
| `/projects` | Redirects to the homepage project section |
| `/about` | About page |
| `/work/:id` | Dynamic case-study page |

Each case study uses a dynamic route, allowing multiple projects to share the same page structure while displaying different content.

## Run Locally

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local address provided by Vite, usually:

http://localhost:5173

## Available Commands

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code using Oxlint |

## Updating Project Content

### Project Cards

Edit `src/data/projects.js` to update project titles, descriptions, tools and images.

### Case Studies

Each case study has a dedicated JavaScript file inside `src/data/`.

The case studies are registered in `src/data/caseStudies.js` and displayed through the reusable case-study component.

### Images and Assets

Add new images to the appropriate folder inside `src/assets/` and import them into the relevant component or data file.

## Deployment

The website is deployed using Netlify.

- Build command: `npm run build`
- Publish directory: `dist`
- Custom domain: `shamso.me`

The `netlify.toml` configuration redirects requests to `index.html`, allowing React Router to handle navigation and direct access to individual case-study pages.

## Author

**Shams Alqadri**

Personal portfolio focused on frontend development, UX/UI design and interactive digital experiences.
