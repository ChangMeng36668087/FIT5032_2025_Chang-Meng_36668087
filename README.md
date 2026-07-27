# NoMash Library - FIT5032 Lab 8

This branch extends the Firebase-authenticated library application with Cloud Firestore book management and constrained queries.

## Lab 8 Features

- Moves Firebase initialization into `src/Firebase/init.js`.
- Adds numeric ISBN and book name records to the Firestore `books` collection.
- Retrieves books with `where`, `orderBy` and `limit` constraints.
- Allows Librarian users to update and delete book documents.
- Gives Reader users query-only access to the book list.
- Protects Firestore writes with role-aware security rules.
- Keeps the Lab 7 Firebase registration, login, role and logout flows.

## Branch

```sh
git switch lab8
```

## Firestore Setup

1. Keep the Lab 7 Firebase values in `.env.local`.
2. Open Firebase Console -> Firestore Database -> Rules.
3. Replace the current rules with the contents of `firestore.rules`.
4. Publish the rules.
5. Sign in with a Librarian account before adding, updating or deleting books.

The ISBN query uses an inequality filter and orders by the same field, so Firestore's default
single-field index is sufficient.

The complete Firebase Rules, test data, screenshot and PDF workflow is documented in
`LAB8_SUBMISSION_GUIDE.md`.

## Main Lab 8 Files

```text
src/Firebase/init.js
src/services/bookService.js
src/views/AddBookView.vue
src/components/BookList.vue
src/router/index.js
src/components/BHeader.vue
firestore.rules
```

## Recommended IDE Setup

[VSCode](https://marketplace.visualstudio.com/items?itemName=Vue.volar) with the Vue - Official extension.

## Project Setup

```sh
npm install
```

The project uses Vue 3, Vue Router 4, Vite 5 and the modular Firebase JavaScript SDK.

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
