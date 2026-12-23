# Portfolio

Source for my personal engineering portfolio website, hosted on GitHub Pages.

## Folder layout

```
index.html                    Homepage: intro, about, resume, projects, contact
projects/project-template.html   Copy this for each new project
assets/css/style.css          All styling (colours are at the top)
assets/js/projects.js         The list of project cards on the homepage
assets/img/                   Images (one folder per project)
assets/files/                 Resume PDF, CAD files, reports
```

## First-time setup

1. In `index.html`, replace every placeholder marked `EDIT` (name, intro, about, resume, contact links).
2. Upload your resume as `assets/files/resume.pdf` (exactly that name).
3. Optional: add a headshot at `assets/img/headshot.jpg` (see the comment in `index.html`).

## Adding a project

1. Copy `projects/project-template.html` and rename it, e.g. `projects/rc-glider.html`.
2. Fill in each section. Delete any section that doesn't apply.
3. Put images in `assets/img/rc-glider/` and files in `assets/files/rc-glider/`.
4. In `assets/js/projects.js`, copy the example block, paste it at the top of the list and fill it in.
   Delete the "Example Project" block once you have a real one.
5. Commit. The homepage shows the new card automatically.
