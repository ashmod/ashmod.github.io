# ashmod.dev

Personal portfolio and blog built with a custom Static Site Generator.

## Features

- Custom Node.js-based SSG for generating static HTML from Markdown
- Responsive design with light/dark mode toggle
- Markdown content management for blog posts and work/projects
- Simple templating system without heavy frameworks
- Hosted on GitHub Pages

## Tech Stack

- **Core**: HTML, CSS, JavaScript
- **SSG**: Custom Node.js script (`scripts/baker.js`)
- **Content**: Markdown files parsed with `marked`
- **Templating**: Custom string replacement engine
- **Hosting**: GitHub Pages

## Installation

### Prerequisites

- Node.js (v14+ recommended)
- npm

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/ashmod/ashmod.github.io.git
   cd ashmod.github.io
   ```

2. Install dependencies:
   ```bash
   npm install
   # Installs: @resvg/resvg-js, fs-extra, gray-matter, marked
   ```

## Usage

### Development Workflow

1. Edit content in `content/` (Markdown files), templates in `templates/`, or styles in `assets/css/style.css`.

2. Build the site:
   ```bash
   npm run build
   ```

3. Preview locally:
   Open `index.html` in a browser or run:
   ```bash
   npx serve .
   ```

### Content Management

#### Blog Posts
Create `content/blog/my-post.md`:
```markdown
---
title: "My Post Title"
accent: "Post"
date: "2025-01-01"
description: "A short summary."
tags: ["tech", "life"]
layout: post
---
Your content here...
```

The build renders a share card from the title to `blog/my-post/card.png`. `accent` is optional and picks the part of the title to color. Set `image` to use your own picture instead.

An inline or themed SVG needs `aria-label` and `data-feed-image="/content/blog/my-post/name.png"`. The build renders that PNG for the RSS feed.

#### Work/Projects
Create `content/projects/my-project.md`:
```markdown
---
title: My Project
year: 2025
description: A short description.
category: TOOL
tags: ["Python", "CLI"]
link: https://github.com/...
layout: project
---
Details about the project...
```

Categories: `TOOL`, `WEB`, `GAME`, `ACADEMIC`, `MISC`, or `OPEN SOURCE` (via `open-source.json`).

## Project Structure

```
.
├── assets/             # Static assets (images, fonts, CSS, JS)
├── content/            # Source content (Markdown)
│   ├── blog/           # Blog posts
│   ├── pages/          # Static pages
│   └── projects/       # Work/project entries
├── scripts/            # Build scripts
│   ├── baker.js        # Static Site Generator
│   └── images.js       # Share card and feed image rendering
├── templates/          # HTML templates
├── .gitignore
├── package.json
└── README.md
```

## Contributing

Contributions are always welcome. Report issues or suggest improvements via GitHub issues.

## License

Licensed under [Creative Commons Attribution 3.0 Unported](https://creativecommons.org/licenses/by/3.0/).
See [LICENSE](LICENSE) for more details.
