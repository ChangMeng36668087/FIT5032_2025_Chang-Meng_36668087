# NoMash Library - FIT5032 Lab 5

This branch extends the Week 4 starter project with events, Vue DevTools testing, Vue Router navigation and a protected members route.

## Lab 5 Features

- Added a Confirm password field with validation on blur.
- Displays `Passwords do not match.` when password values differ.
- Displays `Great to have a friend` when the reason contains the word `friend`.
- Includes a one-way bound Suburb field for the Vue DevTools activity.
- Uses Vue Router for Home, About, Login and Access Denied views.
- Protects the About route with `meta.requiresAuth` and a global navigation guard.
- Provides conditional Login/Logout navigation.
- Redirects authenticated users to the protected About page.

The hardcoded credentials are for this assessed lab demonstration only:

```text
Username: library
Password: Vue123!
```

## Main Lab 5 Files

```text
src/router/index.js
src/App.vue
src/views/HomeView.vue
src/views/AboutView.vue
src/views/LoginView.vue
src/views/AccessDeniedView.vue
src/components/BHeader.vue
src/services/auth.js
```

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
npm install
```

Vue Router 4 is used because it is compatible with the Vue 3 and Vite 5 versions in the Week 4 starter project.

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
