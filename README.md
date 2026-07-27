# NoMash Library - FIT5032 Lab 7

This branch extends the Lab 5 application with Firebase email/password authentication, role-based user profiles and a visible logout flow.

## Lab 7 Features

- Registers users with Firebase Authentication using email and password.
- Stores a `reader` or `librarian` profile in Cloud Firestore.
- Signs users in with Firebase and logs the current user to DevTools Console.
- Displays a role-specific dashboard after authentication.
- Protects the About, Dashboard and Logout routes with a Vue Router guard.
- Signs out through Firebase and logs the current user as `null`.
- Keeps Firebase project configuration in an ignored `.env.local` file.

## Branch

```sh
git switch lab7
```

## Firebase Setup

1. Create a Firebase web project.
2. Enable Authentication -> Email/Password.
3. Create a Cloud Firestore database.
4. Copy `.env.example` to `.env.local` and enter the web app configuration.
5. Restart `npm run dev` after changing environment values.

The `users/{uid}` Firestore documents require rules that permit an authenticated user to create
and read their own profile. The full rules and screenshot workflow are in
`LAB7_SUBMISSION_GUIDE.md`.

## Main Lab 7 Files

```text
src/firebase.js
src/services/firebaseAuth.js
src/router/index.js
src/components/BHeader.vue
src/views/FirebaseRegisterView.vue
src/views/FirebaseSigninView.vue
src/views/RoleDashboardView.vue
src/views/LogoutView.vue
```

## Recommended IDE Setup

[VSCode](https://marketplace.visualstudio.com/items?itemName=Vue.volar) with the Vue - Official extension.

## Project Setup

```sh
npm install
```

Vue Router 4 and the modular Firebase JavaScript SDK are used with Vue 3 and Vite 5.

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with ESLint

```sh
npm run lint
```
