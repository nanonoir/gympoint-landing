# GymPoint Landing | ES / EN

[Read in English](#english-version)

Landing page desarrollada para presentar GymPoint como producto, comunicar criterio de diseño frontend y mostrar decisiones de implementación reales en un entorno de portfolio profesional.

## Demo

Deploy en Vercel: https://gympoint-landing.vercel.app

## Contexto

Este repositorio existe como una pieza separada para documentar de forma pública el proceso de desarrollo de la Landing de GymPoint.

El repositorio oficial del producto completo se encuentra en:

[GymPoint Official Repository](https://github.com/gonzaloogv/GymPoint)

Allí vive el proyecto integral, incluyendo:

- App móvil
- Landing
- Admin Web

## Qué es este proyecto

Una landing profesional construida con React + TypeScript para presentar el producto, reforzar identidad visual y servir como pieza de exhibición técnica para recruiters.

## Qué demuestra técnicamente

- arquitectura modular por secciones y componentes reutilizables
- tipado fuerte con TypeScript
- responsive design orientado a producto real
- integración de servicios externos y formularios con fallback para demo

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Mapbox GL
- Web3Forms
- Cloudinary

## Features destacadas

- Hero y secciones de producto pensadas para comunicar valor de forma clara y visual.
- Sección `Features` con videos reales integrados como previews del producto.
- Formulario `RegisterGymPage` con flujo multi-step, validaciones, integración con mapa y fallback de envío pensado para funcionar también en entornos demo.
- Componentización orientada a escalabilidad y mantenimiento.

## Capturas

### Home

![Home Preview](public/readme/home.PNG)

### Features

![Features Preview](public/readme/featuresSection.PNG)

### Register Gym Page

![Register Gym Page Preview](public/readme/registerGymPage.PNG)

## Estructura general

- `src/components`: bloques de UI, layout, secciones y formulario
- `src/pages`: páginas principales de la app
- `src/hooks`: lógica reutilizable de estado, tema y envío
- `src/data`: contenido estructurado para la landing
- `src/assets`: imágenes y videos del proyecto

## Cómo iniciar el proyecto

1. Clona el repositorio.
2. Configura el archivo `.env` tomando como referencia `.env-example`.
3. Instala dependencias:

```bash
npm install
```

4. Inicia el servidor de desarrollo:

```bash
npm run dev
```

## Autor

Nahuel Nicolás Noir

[![Email](https://img.shields.io/badge/Email-Contact-red?style=for-the-badge&logo=gmail&logoColor=white)](mailto:nicolasnoir91@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile-blue?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nahuelnicolasnoir/)

---

## English Version

Landing page built to present GymPoint as a product, communicate frontend design judgment, and showcase real implementation decisions in a professional portfolio context.

## Demo

Vercel deployment: https://gympoint-landing.vercel.app

## Context

This repository exists as a separate public space to document the development process of the GymPoint landing page.

The official repository for the full product is:

[GymPoint Official Repository](https://github.com/gonzaloogv/GymPoint)

That repository contains the complete project, including:

- Mobile app
- Landing
- Web admin

## What this project is

A professional landing page built with React + TypeScript to present the product, reinforce visual identity, and serve as a technical portfolio piece for recruiters.

## What it demonstrates technically

- modular architecture based on sections and reusable components
- strong typing with TypeScript
- responsive design oriented to a real product experience
- external service integration and form fallback behavior for demo environments

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Mapbox GL
- Web3Forms
- Cloudinary

## Highlighted features

- Hero and product sections designed to communicate value clearly and visually.
- `Features` section with real product videos integrated as previews.
- `RegisterGymPage` form with multi-step flow, validations, map integration, and a submission fallback designed to keep working in demo environments.
- Component structure focused on scalability and maintainability.

## Project structure

- `src/components`: UI blocks, layout, sections, and form components
- `src/pages`: main application pages
- `src/hooks`: reusable logic for state, theme, and submission flow
- `src/data`: structured content for the landing
- `src/assets`: project images and videos

## How to run the project

1. Clone the repository.
2. Configure the `.env` file using `.env-example` as reference.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

## Author

Nahuel Nicolás Noir

[![Email](https://img.shields.io/badge/Email-Contact-red?style=for-the-badge&logo=gmail&logoColor=white)](mailto:nicolasnoir91@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile-blue?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nahuelnicolasnoir/)
