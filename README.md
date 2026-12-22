# My Apps — GitHub Pages Website

A simple, responsive directory website for all your apps, desktop software, websites and games.

## Files
- `index.html` — page structure
- `style.css` — design and responsive layout
- `apps.js` — **edit this file to add or update your projects**
- `script.js` — search and category filters

## Add an app
Open `apps.js` and add another object inside the `apps` array:

```js
{
  name: "My New App",
  description: "A short explanation of what it does.",
  platform: "Android",
  status: "Available",
  link: "https://example.com/my-app.apk",
  icon: "04"
}
```

Use `Android`, `Windows`, `Web`, or `Games` for the platform so the category filters work. The link can point to an APK release, website, GitHub repository, or game page.

You can change the website title and GitHub profile link in `websiteSettings` at the bottom of `apps.js`.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `my-apps`).
2. Upload all four files to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then save.
6. Your site will be available at `https://YOUR_USERNAME.github.io/my-apps/`.

No build tools or installation required.
