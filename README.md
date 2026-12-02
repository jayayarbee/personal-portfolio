# Jihan Bangara · Portfolio

A standalone Next.js App Router portfolio with seven pages, light and dark modes, and a validated contact draft form.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
npm run build
```

The build exports static files to `out/`. To deploy on Vercel, import a repository containing this folder. Set the project root to this folder if it sits inside a larger repository, select the Next.js preset, and deploy. No environment variables are required.

## Update content

Edit `content/portfolio.js` to update profile links, projects, skills, and achievements. Edit the About and Experience pages in `app/[section]/page.jsx`. Add a public email to enable email drafting. Without one, the contact form creates a local draft for visitors to copy into LinkedIn. The form does not store or transmit visitor data.

Project descriptions and links are based on the public GitHub repositories. Education and location come from LinkedIn. The About page uses interests shared for this site.
