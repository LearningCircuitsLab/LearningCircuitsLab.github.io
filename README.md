# Learning Circuits Lab website

Source of [learningcircuitslab.github.io](https://learningcircuitslab.github.io), built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run it locally

Requires Node.js 22.23 or newer.

```bash
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # production build in dist/
```

## Where the content lives

| What | File(s) | Notes |
| --- | --- | --- |
| People | `src/content/people/<name>.md` | Front matter: `name`, `role`, `photo`, `start`, `order`, `alumni`, links. Body = bio. Photos (square) in `public/images/people/`. |
| Research lines | `src/content/research/<slug>.md` | Front matter: `title`, `question`, `summary`, `image`, `order`, `status`, `keywords`, `people` (person file names), `collaborators`. Body = full text. |
| Publications | `src/data/publications.yaml` | One entry per paper; `lab: true` marks lab papers, `featured: true` the paper on the home page. |
| News | `src/data/news.yaml` | `date`, `title`, optional `link`. The latest four appear on the home page. |
| Home, Join, Contact | `src/pages/*.astro` | Page text is written directly in these files. |
| Styles | `src/styles/global.css` | Colours and fonts are CSS variables at the top (light and dark mode). |
| Images, video | `public/` | Served as-is. Keep images under ~300 KB (WebP), and use MP4 instead of GIF. |

Old URLs (`/team`, `/res1`, `/vacancies`) redirect to the new pages (see `astro.config.mjs`).

## One-time GitHub setting

In the repository settings, under **Pages → Build and deployment → Source**, choose **GitHub Actions**.

Website source code is available under the MIT License.
