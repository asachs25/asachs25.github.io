# Annette Sachs — Portfolio

My personal portfolio site: a single scrolling page that introduces me, my projects, skills and experience as a data scientist. It's built with React, Vite and Bootstrap and is fully static: no database, no server and no secret keys. The build output is plain HTML, CSS, JavaScript and images, hosted for free on GitHub Pages. All the content lives in two JSON files, so updating the site never means touching the page code.

## Run it locally

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173). The page reloads automatically when you save a file.

To check the production build locally:

```bash
npm run build     # creates the dist/ folder
npm run preview   # serves dist/ so you can look at it
```

## Change the content

Everything you'd want to edit is in `src/data/`:

| File | What's in it |
| --- | --- |
| `src/data/site.json` | Page title and description, name, tagline, about text, skills, certifications, languages, experience, education, contact links |
| `src/data/projects.json` | One entry per project |

Colours live in `src/styles/theme.css` (dark and light palettes side by side).

### Example: add a project

1. Put a screenshot in `public/projects/`, e.g. `public/projects/choices.png` (about 1600×1000 px works well).
2. Open `src/data/projects.json` and add a new `{ ... }` entry after the existing one. Don't forget the comma between entries:

```json
[
  {
    "title": "Sonara",
    "...": "the existing project stays as it is"
  },
  {
    "title": "My New Project",
    "subtitle": "One short line about it",
    "image": "projects/choices.png",
    "imageAlt": "Describe what the screenshot shows",
    "description": "What it does and why, in two or three sentences.",
    "myRole": "What I did on it.",
    "highlights": [
      "One thing worth pointing out",
      "Another one"
    ],
    "tags": ["Python", "pandas", "scikit-learn"],
    "links": {
      "code": "https://github.com/asachs25/my-new-project",
      "demo": ""
    }
  }
]
```

Leave `"demo": ""` empty (or remove it) if there's no live demo, and the button won't appear. The same goes for `subtitle`, `myRole` and `highlights`.

To replace Sonara's placeholder image, add e.g. `public/projects/sonara.png` and change `"image"` to `"projects/sonara.png"`.

**Tip:** JSON is strict. Use double quotes, put commas between items, and leave no comma after the last item. If the page goes blank in `npm run dev`, the terminal will point to the line with the mistake.

## Deploy to GitHub Pages

1. **Create the repository** on GitHub named `asachs25.github.io`. It must be **public** to use Pages on a free account.
2. **Push this code** to the `main` branch.
3. **Turn on Pages:** in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. **Wait for the workflow:** the file `.github/workflows/deploy.yml` runs `npm run build` and publishes `dist/`. Watch it under the **Actions** tab. When it's green, the site is live at https://asachs25.github.io/.

### The `base` setting (read this if the page is blank)

`vite.config.js` has one line that must match your repository name:

```js
const BASE = '/'            // repo named asachs25.github.io  ← current setting
const BASE = '/portfolio/'  // any other repo name, e.g. "portfolio"
```

**A blank page after deploying almost always means `base` is wrong.** If you ever change the repo name, also update `meta.siteUrl` in `site.json` so link previews point to the right place.

Every push to `main` redeploys the site automatically.
