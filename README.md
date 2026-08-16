# FlyRank AI FE-01

## Overview

This repository was created as part of the FlyRank AI internship FE-01 assignment.

The purpose of this repository is to demonstrate a basic AI-assisted development workflow using Git, GitHub, and Claude Code.

## Tech Stack

* Node.js
* React
* Vite
* Git
* GitHub
* VS Code
* Claude Code
* Markdown

## Project Structure

```text
flyrank-ai-fe-01/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── LICENSE
├── .gitignore
└── CLAUDE.md
```

## Development Workflow

1. Create or switch to a branch for your work:

   ```bash
   git checkout -b your-branch-name
   ```

2. Make the required changes in the project.

3. Review your changes before committing:

   ```bash
   git status
   git diff
   ```

4. Commit using [Conventional Commits](https://www.conventionalcommits.org/) with the format `type: description`:

   ```bash
   git commit -m "docs: improve README getting started section"
   ```

   Examples:

   * `docs: improve README getting started section`
   * `chore: add project configuration`

5. Push your branch to GitHub:

   ```bash
   git push -u origin your-branch-name
   ```

For full development conventions, see [CLAUDE.md](CLAUDE.md).

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18 or later recommended)
* [Git](https://git-scm.com/) — required for cloning and version control
* [VS Code](https://code.visualstudio.com/) — recommended editor

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/safuan36/flyrank-ai-fe-01.git
   ```

2. Enter the project directory:

   ```bash
   cd flyrank-ai-fe-01
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Open the URL shown in the terminal (usually `http://localhost:5173`).

5. Read [CLAUDE.md](CLAUDE.md) for project conventions and AI assistant guidelines.

## AI-Assisted Development

Claude Code is used in this repository to assist with documentation review, development tasks, and improvements.

## License

This project is licensed under the MIT License.
