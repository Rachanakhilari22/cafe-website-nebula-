# Fourfold

A responsive multi-page website for a team of four BSc Computer Science students. It uses plain HTML, CSS, and JavaScript, so no package installation or build step is needed.

## Run locally

Open `index.html` in a browser. For a more realistic local server, use the Live Server extension in Visual Studio Code and open the provided local URL.

## File guide

- `index.html` — Homepage, team introduction, and overview of the team’s approach.
- `about.html` — About page with the team story, shared values, and four collaboration focus areas. Replace the role descriptions with your real names and details as the team agrees.
- `contact.html` — Contact page and accessible contact form. The form currently validates and displays a demo message; it does **not** send or store submissions. Connect a backend or trusted form service before using it to collect messages.
- `css/styles.css` — Shared colors, typography, page layouts, components, and mobile/tablet responsive styles.
- `js/main.js` — Mobile navigation toggle, automatic footer year, and contact-form demo behavior.
- `.gitignore` — Ignores common local editor and operating-system files.

The page structure and styling are intentionally shared: edit a shared component once in `styles.css` and it will update across all three pages.

## Collaborate as a team of four

1. Create a GitHub repository and add all four students as collaborators.
2. One student can publish this folder as the initial commit. From a terminal in the project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Create Fourfold student team website"
   git branch -M main
   git remote add origin https://github.com/OWNER/REPOSITORY.git
   git push -u origin main
   ```

   Replace `OWNER/REPOSITORY` with the GitHub repository path.
3. Each student should create a short-lived branch for a focused change, for example `feature/about-page`, `feature/contact-form`, or `style/mobile-layout`.
4. Keep each change focused, pull the latest `main` before starting, and open a pull request for another teammate to review before merging.
5. Agree on file ownership for each task, but coordinate edits to `styles.css` and `main.js` because they are shared across pages. Resolve conflicts together rather than overwriting another person’s work.
6. Use GitHub Issues or a Project board to divide work, assign owners, and track review/testing.

Suggested starting areas (rotate as needed): homepage/content, about page/team details, contact page/form integration, and shared styles/accessibility/testing. Everyone should review pull requests and test changes at desktop and mobile widths.
