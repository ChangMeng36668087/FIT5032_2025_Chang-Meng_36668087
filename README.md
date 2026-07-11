# FIT5032 Lab Portfolio

This repository contains the weekly lab work for FIT5032. It is built with Vue 3 and Vite, with Bootstrap 5 added for Lab 3.

## Student Information

- Name: Chang Meng
- Student ID: 36668087

## Lab 1: Vue Component Basics

Lab 1 introduces Vue single-file components and basic data rendering.

Completed work:

- Created the reusable `MyName.vue` component.
- Stored the student's name in component data.
- Displayed the name with Vue interpolation.
- Added scoped styling to the component.

Main file:

```text
src/components/MyName.vue
```

## Lab 2: JSON Data and Vue Directives

Lab 2 demonstrates how Vue can process and display data imported from JSON files.

Completed work:

- Imported author and bookstore JSON data.
- Rendered arrays and object properties with `v-for`.
- Filtered authors by birth year with a computed property.
- Mapped nested arrays to display famous works.
- Used `find()` to locate specific authors.
- Displayed nested objects and arrays.
- Implemented conditional rendering with `v-if` and `v-else`.
- Applied attribute, class and style bindings to highlight an author.

Main files:

```text
src/components/JSON.vue
src/assets/json/authors.json
src/assets/json/bookstores.json
```

## Lab 3: Bootstrap User Information Form

Lab 3 extends the Vue project with Bootstrap 5 and implements a responsive user information form.

Completed work:

- Installed and imported Bootstrap 5 CSS and JavaScript.
- Created inputs for username, password, Australian residency, gender and reason for joining.
- Bound all fields to reactive form data with `v-model`.
- Added working Submit and Clear buttons.
- Displayed each submitted record in a Bootstrap card.
- Used Bootstrap grid breakpoints to support different screen widths.
- Kept the paired fields in two columns from the `sm` breakpoint (`>=576px`).
- Changed the layout to one column below `576px`.

Main files:

```text
src/labs/Lab3App.vue
src/components/Form.vue
src/style.css
```

The responsive fields use the following Bootstrap classes:

```html
<div class="col-12 col-sm-6">
```

At 600px and 900px, the paired fields remain in two columns. Below 576px, each field occupies a full row.

## Switching Between Labs

The earlier lab work and Lab 3 are separated into top-level components:

```text
src/labs/PreviousLabsApp.vue
src/labs/Lab3App.vue
```

Open `src/App.vue` and set `activeLab` to the page that should be displayed.

Display Lab 3:

```js
const activeLab = labs.lab3
```

Display the Lab 1 and Lab 2 work:

```js
const activeLab = labs.previous
```

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) with the [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) extension is recommended.

## Project Setup

Install the project dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

Create a production build:

```sh
npm run build
```

Run the linters:

```sh
npm run lint
```
