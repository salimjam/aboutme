# Salim Jamadar — executive career portfolio

Static, dependency-free GitHub Pages site. All content is editable. No API keys, analytics, backend or build step.

## Publish
1. Extract this ZIP. Create a GitHub repository (e.g. `career-site`).
2. Upload the CONTENTS of the extracted folder to the repository root, including `index.html`, `style.css`, `profile.js`, `app.js` and `.nojekyll`. Commit to `main`.
3. In repository Settings → Pages, select Deploy from a branch, main, /(root), Save.
4. Open the published URL shown in Settings → Pages. Typical URL: `https://YOUR-USERNAME.github.io/career-site/`. For a repository named `YOUR-USERNAME.github.io`, use the root URL.

## Edit
- `profile.js`: chronological career records and 12 case studies. Each steps array represents a row of architecture components; the page renders arrows between rows.
- `index.html`: hero, impact metrics, expertise and LinkedIn link.
- `style.css`: theme, responsive layout and typography.
- `app.js`: filters, case study diagrams and expandable career history.

Open index.html locally in a browser for a preview. All URLs for site assets are relative and work on project Pages sites.

## Before publishing
This is a public portfolio. Phone and email, private resumes and internal data are deliberately excluded. Verify employer titles, dates, public disclosure permissions and metric wording. BNY corporate grade chronology is not asserted; conflicting migration duration and FTE figures are omitted. AI deployments are counted across initiatives, not attributed to any individual workflow. Diagrams are conceptual rather than exact production topology. Certifications are listed as historical credentials, not verified active status. Add a sanitized public resume manually if desired, then link it from the contact section. Never upload the private master profile or internal artifacts to a public repository.

## Portrait and employer logos (v2)
- All ten supplied employer logos are in `assets/logos/`, mapped by employer name in `app.js`. The Mphasis logo represents the EDS / Mphasis entry.
- To add your photo, place a portrait at `assets/profile-photo.jpg`, change the hero image `src` in `index.html` from `assets/profile-photo.svg` to `assets/profile-photo.jpg`, and change its alt text to `Salim Jamadar`. A 4:5 portrait is ideal.
- Upload the entire `assets` directory along with the HTML, CSS and JS files. Relative paths support GitHub Pages project URLs. Review image usage and public disclosure before publishing.
