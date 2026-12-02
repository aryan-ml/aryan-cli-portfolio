# Aryan Agrawal — Terminal Portfolio

A static, terminal-style portfolio for **Aryan Agrawal**, Computer Vision Researcher / Engineer. The site runs entirely in the browser with vanilla HTML, CSS and JavaScript, and is designed to be served directly by GitHub Pages.

**Live:** [aryan-ml.github.io/aryan-cli-portfolio](https://aryan-ml.github.io/aryan-cli-portfolio/)

## What is here

- A dark Linux-style terminal landing page with responsive ASCII art and a wave animation.
- A working virtual file system with `ls`, `cd`, `cat`, `pwd`, `whoami`, `resume`, `help`, `history`, `date` and `clear`.
- Command history with the arrow keys, Tab completion for commands and paths, and a hidden directory.
- Separate research, projects, skills, patents, achievements and certifications content.
- A downloadable A4 resume generated from `assets/resume.html` and `assets/resume.css`.
- No framework, build step, package manager or external runtime dependency. The only font files are self-hosted.

## Commands

| Command | What it does |
| --- | --- |
| `start` | Enter the terminal |
| `ls` | List the current directory |
| `ls -a` | Include hidden entries |
| `cd <dir>` | Change directory |
| `cat <file>` | Read a file or view a certificate |
| `pwd` | Print the current path |
| `whoami` | Show the ASCII portrait and profile |
| `resume` | Open or download the resume |
| `history` | Show entered commands |
| `date` | Print the local system date |
| `help` | Toggle the command reference |
| `clear` | Clear the terminal output |

`Ctrl+L` also clears the screen. `Tab` completes commands and paths. `↑` and `↓` walk through command history. `Esc` closes the command reference.

## File system

```text
~
├── home
├── about
├── education
├── research/
│   ├── overview
│   ├── experience
│   └── publications
├── projects/
│   ├── deepfake-detection
│   ├── visual-sudoku-solver
│   ├── laser-microphone
│   └── geofenced-honk-detection
├── skills
├── patents
├── achievements
├── certifications/
│   ├── cs50.jpg
│   ├── google-ml-engineer.jpg
│   └── supervised-ml.jpg
├── resume
├── contact
└── .hidden/
    └── secret.txt
```

## Run locally

No installation is required. Serve the repository root with any static file server:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

Opening `index.html` directly with a `file://` URL mostly works, but a local server matches GitHub Pages more closely (fonts, CSP and relative links).

## Project structure

```text
index.html                       Page shell, metadata, landing, command panel
script.js                        Virtual file system, commands, terminal behaviour
style.css                        Terminal styling and responsive layout
assets/
  Aryan-Agrawal-Resume.pdf       Generated resume
  resume.html                    Resume source
  resume.css                     Resume styling for screen and print
  social-card.png                Open Graph / Twitter card
  favicon.svg                    Site icon (SVG)
  noscript.css                   Static fallback when JavaScript is disabled
  certifications/                Certificate images (JPG)
  fonts/                         Self-hosted IBM Plex Mono (OFL)
favicon.ico                      Legacy site icon fallback
Readme.md
```

## Editing content

Profile content lives in the `fs` object at the top of `script.js`. Each entry is either a directory, a text file, or a certificate:

- Text entries are trusted strings rendered into the terminal.
- Certificate entries carry a title, date, image path, alt text and optional verification URL.
- The long ASCII portrait is a `<template id="whoami-ascii">` at the bottom of `index.html`.

Keep user input out of `innerHTML`. Echoed commands and command errors use `textContent`; list output escapes names. This is deliberate.

### Research disclosure

The research experience and output are intentionally broad. Project names, datasets, methods and results are withheld while manuscripts and patent applications are under review. Do not add unpublished details without permission.

### Rebuilding the resume

Install a Chromium/Chrome binary, edit `assets/resume.html`, then print it to PDF:

```sh
google-chrome --headless --disable-gpu --no-sandbox --no-pdf-header-footer \
  --print-to-pdf=assets/Aryan-Agrawal-Resume.pdf \
  "file://$PWD/assets/resume.html"
```

The resume and site should be kept in sync. The public resume intentionally omits a phone number.

## Deployment

The site is a plain static site. For GitHub Pages, publish the repository root from the `main` branch. No build or Jekyll processing is required. The `index.html` file is the entry point.

## Accessibility and security

- Responsive layout with a viewport meta tag, safe-area padding, a sticky input line and mobile command panel.
- Skip link, visible focus styles, labelled terminal input, live output region, reduced-motion support and a `<noscript>` fallback.
- Content Security Policy restricts scripts, styles, fonts and images to the site itself.
- External links use `rel="noopener noreferrer"`; the download link is same-origin.
- No analytics, cookies, third-party scripts or remote fonts are loaded.

## Credits

Typography: [IBM Plex Mono](https://github.com/IBM/plex), licensed under the SIL Open Font License 1.1. The license is included at `assets/fonts/OFL.txt`.
