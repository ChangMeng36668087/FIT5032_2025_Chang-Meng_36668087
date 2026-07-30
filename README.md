# NoMash Library - FIT5032 Lab 12

This branch adds a GitHub Actions CI/CD pipeline that builds the cumulative Vue/Vite
application and deploys the generated static site to GitHub Pages.

## Lab 12 Features

- Runs CI/CD automatically whenever the `lab12` branch is pushed.
- Allows a manual deployment from the GitHub Actions tab with `workflow_dispatch`.
- Installs reproducible dependencies with `npm ci`.
- Builds the Vue application with the repository-specific GitHub Pages base path.
- Uploads `dist` as a GitHub Pages artifact and deploys it with GitHub's official actions.
- Copies `index.html` to `404.html` so Vue Router history URLs can load on GitHub Pages.
- Preserves `/` as the local and Cloudflare base path.
- Passes Firebase and OpenWeather configuration from GitHub Actions secrets.
- Includes researched submission answers about TTFB reduction and hotlink prevention.

## Branch

```sh
git switch lab12
git status
```

## Local Development

```sh
npm install
npm run dev
```

Local development continues to use `/` as its base URL.

## Local GitHub Pages Build Test

PowerShell:

```powershell
$env:VITE_BASE_PATH="/FIT5032_2026_ChangMeng_36668087_Lab/"
npm run build
Remove-Item Env:VITE_BASE_PATH
```

The generated asset URLs should begin with:

```text
/FIT5032_2026_ChangMeng_36668087_Lab/
```

## GitHub Pages Setup

1. Open the repository's **Settings -> Pages** page.
2. Set **Source** to **GitHub Actions**.
3. Add the required `VITE_*` values under
   **Settings -> Secrets and variables -> Actions**.
4. Push the completed branch to `origin/lab12`.
5. Watch **Deploy Lab 12 to GitHub Pages** in the Actions tab.

Expected deployment address:

```text
https://changmeng36668087.github.io/FIT5032_2026_ChangMeng_36668087_Lab/
```

## Main Lab 12 Files

```text
.github/workflows/deploy.yml
vite.config.js
src/router/index.js
src/components/BHeader.vue
LAB12_SUBMISSION_GUIDE.md
```

## Verification

```sh
npm run build
npx eslint vite.config.js src/router/index.js src/components/BHeader.vue
```

The complete GitHub Pages, Actions screenshot, research answer and PDF workflow is in
`LAB12_SUBMISSION_GUIDE.md`.
