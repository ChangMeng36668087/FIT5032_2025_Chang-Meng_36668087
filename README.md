# FIT5032 Lab Portfolio

This repository contains the weekly lab work for FIT5032. It is built with Vue 3 and Vite, with Bootstrap 5 added for Lab 3 and PrimeVue added for Lab 4.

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

## Lab 4: Form Validation and PrimeVue DataTable

Lab 4 extends the user information form with HTML built-in validation, Vue validation and a PrimeVue DataTable.

Completed work:

- Preserved an unvalidated Activity 1 form to demonstrate the original behaviour.
- Added HTML built-in validation attributes for Activity 2.
- Added five Vue validation groups for username, password, residency, gender and reason.
- Added inline Bootstrap validation feedback on blur, input and form submission.
- Installed PrimeVue and configured the Aura theme.
- Replaced submitted cards with a sortable and paginated PrimeVue DataTable.
- Used Bootstrap `md` breakpoints so the form uses one column at 600px and two columns at 900px.

Main files:

```text
src/labs/Lab4App.vue
src/components/lab4/ActivityOneForm.vue
src/components/lab4/ActivityTwoForm.vue
src/components/lab4/ValidatedUserTable.vue
src/main.js
```

The Lab 4 page includes tabs for each assessed stage, making it possible to capture Activity 1, Activity 2 and Activity 3 separately.

## Switching Between Labs 1-4 on Main

The following component selector applies only to Labs 1-4 on the `main` branch. Lab 5 must be opened with `git switch lab5` as described above.

The weekly lab work is separated into top-level components:

```text
src/labs/PreviousLabsApp.vue
src/labs/Lab3App.vue
src/labs/Lab4App.vue
```

Open `src/App.vue` and set `activeLab` to the Lab 1-4 page that should be displayed.

Display Lab 3:

```js
const activeLab = labs.lab3
```

Display Lab 4:

```js
const activeLab = labs.lab4
```

Display the Lab 1 and Lab 2 work:

```js
const activeLab = labs.previous
```


## Continue with Lab 5

Lab 5 is maintained on the separate `lab5` branch because it starts from the Week 4 end project and introduces a different application structure with Vue Router.

Before switching branches, check that the current work has been committed or safely stored:

```sh
git status
```

Switch from `main` to Lab 5:

```sh
git switch lab5
```

Confirm the active branch:

```sh
git branch --show-current
```

The output should be:

```text
lab5
```

Install the Lab 5 dependencies and start the application:

```sh
npm install
npm run dev
```

Then open the local address displayed by Vite, normally `http://localhost:5173/`.

To return to the Lab 1-4 portfolio on `main`:

```sh
git switch main
npm install
npm run dev
```

If Git reports that local changes would be overwritten, do not force the switch. Commit the current work or use `git stash` first.

### Lab 5 Topics

- Confirm-password and form-event validation.
- VueJS DevTools component testing.
- Vue Router navigation with Home, About and Login views.
- Protected routes, authentication checks and conditional Login/Logout navigation.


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
