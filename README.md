# ForoMovies

**[Live demo → foromovies.netlify.app](https://foromovies.netlify.app/)**

*[Leer en español](#español)*

ForoMovies is a web app for browsing movies and TV series, built with React and TypeScript on top of [The Movie Database (TMDB)](https://www.themoviedb.org/) API. All of its text is in Spanish.

## Features

- **Home page**: a carousel and grids with the most popular movies and series of the moment.
- **Search**: one search for both movies and series, with the results sorted by popularity.
- **Movie and series pages**: poster, backdrop, original title, genres and synopsis, a carousel with the cast and the characters they play, and similar titles.
- **Seasons and episodes**: a tab for each season of a series, and a collapsible panel for each episode with its synopsis and guest stars.
- **Collapsible side menu**.

The Movies, Series, Profile and Log in menu entries are planned but not built yet.

## Tech stack

- **React 18** and **TypeScript**, created with **Create React App**
- **React Router 6** for routing, **React Context** for state, **Axios** for requests
- **Tailwind CSS** for styling, **Font Awesome** for icons, **react-glider** for the carousels
- Deployed on **Netlify**

## Running it locally

Requires Node.js 16 or later and a free [TMDB API key](https://www.themoviedb.org/settings/api).

```bash
git clone https://github.com/NickMan016/foromovies.git
cd foromovies
npm install
cp .env.example .env   # then set REACT_APP_TMDB_API_KEY in .env
npm start
```

The app opens at `http://localhost:3000`. Because the key is a `REACT_APP_*` variable, it ends up in the browser bundle, so do not use a key you need to keep secret.

| Script | What it does |
|---|---|
| `npm start` | Starts the development server |
| `npm run build` | Builds for production into `build/` |
| `npm test` | Runs the tests in watch mode |

This product uses the TMDB API but is not endorsed or certified by TMDB.

---

## Español

**[Ver demo → foromovies.netlify.app](https://foromovies.netlify.app/)**

ForoMovies es una aplicación web para explorar películas y series, hecha con React y TypeScript sobre la API de [The Movie Database (TMDB)](https://www.themoviedb.org/). Toda su interfaz está en español.

### Funciones

- **Inicio**: un carrusel y cuadrículas con las películas y series más populares del momento.
- **Búsqueda**: una sola búsqueda para películas y series, con los resultados ordenados por popularidad.
- **Página de cada película y serie**: póster, fondo, título original, géneros y sinopsis, un carrusel con el reparto y los personajes que interpretan, y títulos similares.
- **Temporadas y capítulos**: una pestaña por cada temporada de la serie, y un panel desplegable por capítulo con su sinopsis y sus artistas invitados.
- **Menú lateral** que se abre y se cierra.

Las opciones Películas, Series, Perfil e Iniciar sesión del menú están planeadas, pero todavía no existen.

### Tecnologías

React 18, TypeScript y Create React App, React Router 6, React Context, Axios, Tailwind CSS, Font Awesome y react-glider. Desplegada en Netlify.

### Correrlo en local

Necesitas Node.js 16 o más reciente y una [llave de la API de TMDB](https://www.themoviedb.org/settings/api), que es gratuita.

```bash
git clone https://github.com/NickMan016/foromovies.git
cd foromovies
npm install
cp .env.example .env   # luego pon tu REACT_APP_TMDB_API_KEY en .env
npm start
```

La app se abre en `http://localhost:3000`. Como la llave es una variable `REACT_APP_*`, queda dentro del código que descarga el navegador, así que no uses una llave que necesites mantener en secreto.

Este producto usa la API de TMDB, pero TMDB no lo respalda ni lo certifica.
