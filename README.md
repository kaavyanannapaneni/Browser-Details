# Browser Details

[Link](https://kaavyanannapaneni.github.io/browser-details/) - WIP

## Installation

1. Clone the repo

```bash
git clone <repo>
```

2. Navigate to folder

```bash
cd <project-folder>
```

3. Install dependencies

```bash
npm install
```

4. Start the dev server

```bash
npm run dev
```

5. Access the application on a browser

```
http://localhost:5173/
```

## Deploying using github pages

1. gh-pages to publish gh-pages branch

```
npm i gh-pages
```

2. In `vite.config.js` add

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/<repo-name>/',
})
```

3. `package.json` add

```json
 "homepage": "https://<username>.github.io/<repo-name>/",

  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist",
  },
```
