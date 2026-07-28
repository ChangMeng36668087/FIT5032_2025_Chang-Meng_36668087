# NoMash Library - FIT5032 Lab 9

This branch extends the Firebase-authenticated library application with HTTP Cloud Functions,
a Firestore book counter and a live catalogue data marketplace.

## Lab 9 Features

- Adds a Node.js and Express health-check server for the setup activity.
- Implements `countBooks` as a Firebase HTTP function.
- Counts documents in the Firestore `books` collection.
- Calls the deployed or emulated function from Vue with Axios.
- Implements `bookDataMarketplace` for the D/HD task.
- Converts Firestore book metadata into Academic or Commercial JSON data-package quotes.
- Displays quote totals and a privacy-safe dataset preview in a responsive Vue page.
- Supports Firebase Functions Emulator URLs through `.env.local`.
- Retains the Lab 7 authentication and Lab 8 Firestore CRUD features.

## Branch

```sh
git switch lab9
```

## Install

Install the Vue, Axios, Express and Firebase CLI dependencies:

```sh
npm install
```

Install the Cloud Functions dependencies:

```sh
cd functions
npm install
cd ..
```

## Local Commands

```sh
npm start
npm run dev
npm run functions:serve
```

The Node setup server uses `http://localhost:3000`. Vite normally uses
`http://localhost:5173`, and the Functions Emulator normally uses
`http://localhost:5001`.

## Firebase Deployment

Cloud deployment requires the project owner to sign in and control the billing account:

```sh
npx firebase login
npx firebase use fit5032-lab7-274ad
npm run functions:deploy
```

The Firebase project must be on the Blaze plan before Cloud Functions can be deployed.
Review billing alerts and quotas before deployment. Do not place Firebase credentials or
service-account files in Git.

## Front-end Routes

```text
/book-count
/data-marketplace
```

By default, the front end derives deployed function URLs from
`VITE_FIREBASE_PROJECT_ID` and `VITE_FUNCTIONS_REGION`. To test the Functions Emulator,
add the following line to `.env.local`, restart Vite, and sign in to the Firebase CLI:

```env
VITE_USE_FUNCTIONS_EMULATOR=true
```

The complete deployment, screenshot, Git and PDF workflow is documented in
`LAB9_SUBMISSION_GUIDE.md`.

## Main Lab 9 Files

```text
server.js
firebase.json
.firebaserc
functions/index.js
functions/package.json
src/services/cloudFunctionService.js
src/views/GetBookCountView.vue
src/views/BookDataMarketplaceView.vue
src/router/index.js
src/components/BHeader.vue
```

## Verification

```sh
npm run build
npx eslint server.js src/services/cloudFunctionService.js src/views/GetBookCountView.vue
node --check functions/index.js
```
