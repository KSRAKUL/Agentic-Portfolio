# K S Rakul | Portfolio

My personal website. I'm an Agentic AI Engineer, and this is where I show the AI agents, mobile apps, websites and research I have built.

![Home page](docs/home.webp)

## What's inside

| Page | What you will find |
| --- | --- |
| **Home** | A short introduction, a replay of an incident where you approve the fix yourself, selected projects, awards and my tools |
| **About** | My story, experience, education and skills |
| **Projects** | Nine projects with real screenshots, plus the ones I built in college |

![Tools globe](docs/tools.webp)

## Details worth a look

- **A moving ring** of small live cards around the headline. Signals travel round the ring and light up each card they reach.
- **A 3D globe of my tools** that you can turn by hand. It keeps the speed of your throw and slows down gently.
- **You approve the fix.** The Behave section replays a real test, and nothing happens until you press Approve.
- **Light and dark themes.** The new theme opens as a circle from the button.
- **Made for everyone.** It works with a keyboard, on small phones, and with reduced motion turned on.

| About | Projects |
| --- | --- |
| ![About page](docs/about.webp) | ![Projects page](docs/projects.webp) |

## Built with

Plain HTML, CSS and JavaScript. There is no framework and nothing to install. A small Node.js script turns the content file into the finished pages.

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/KSRAKUL/Agentic-Portfolio.git
cd Agentic-Portfolio
node build.mjs
node serve.mjs
```

Then open http://localhost:4321.

## Project structure

```text
src/content.mjs   All the text, projects and links
src/style.css     Design and animations
src/main.js       Ring, globe, replay, tabs and theme button
src/icons/        Tool and brand icons
build.mjs         Builds the pages
serve.mjs         Shows the site on your computer
site/             The finished website, ready to host
```

To change something, edit `src/content.mjs` and run `node build.mjs` again.

## Put it online

Upload the `site` folder to any static host, such as Netlify, Cloudflare Pages or Vercel. Set your own domain in `src/content.mjs` first, so that shared links show the right address and picture.

## Featured projects

- [Behave](https://github.com/KSRAKUL/AgenticAI-Behave): AI agents that investigate and fix application incidents, with a person approving every fix
- [Asset Manager](https://github.com/KSRAKUL/NetworkServerAssetManager): finds the servers a company forgot, and proves every change
- [DeploywiseAI](https://github.com/KSRAKUL/DeploywiseAI-IntelligentWorkflowAnalysis-Simulation): tells you a release is risky before you ship it
- [EcoCrops](https://github.com/KSRAKUL/EcoCrops): tells farmers in Tamil Nadu what to grow, and when
- [ScanMyBody](https://github.com/KSRAKUL/ScanMyBody---Mobile-App): reads a brain MRI and shows where it looked (a research project, not a medical device)

## Contact

[LinkedIn](https://www.linkedin.com/in/ksrakul/) · [LeetCode](https://leetcode.com/u/ksrakul27/) · [ksrakul27@gmail.com](mailto:ksrakul27@gmail.com)

## Credits

Fonts: [Funnel Display and Funnel Sans](https://github.com/Dicotype/Funnel), SIL Open Font License. Icons: [Simple Icons](https://simpleicons.org). Company, university and product logos belong to their owners. Photos of me and my project screenshots are not free to reuse.
