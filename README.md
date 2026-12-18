# Surendra Babu — Personal Portfolio

A responsive, dark-themed personal portfolio built with plain HTML, CSS and JavaScript. No framework, package manager or build step is required.

## Files
- `index.html` — page structure and sections.
- `style.css` — visual design, responsive layout and mobile navigation styling.
- `script.js` — renders the portfolio content and handles the mobile menu.
- `content.js` — **the main file to edit when your resume changes**.

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in Chrome, Edge or Firefox.
3. Edit `content.js` when you want to update your name, summary, skills, experience, projects, education, certifications or links.
4. Save and refresh the browser.

For best results, use a small local web server or VS Code's Live Server extension while editing. The site also works as a static website.

## Add your resume PDF
1. Create an `assets` folder beside `index.html`.
2. Copy your latest resume PDF into it, for example `Surendra_Babu_Resume.pdf`.
3. In `content.js`, set `profile.resume` to `assets/Surendra_Babu_Resume.pdf`.
4. Refresh. The Resume button will then open the PDF.

## Update your portfolio
Most updates only require editing `content.js`:
- `profile` — contact details, professional title, summary and links.
- `skills` — skill group headings and tags.
- `experience` — roles, dates, summaries and achievement bullets.
- `projects` — project descriptions, technologies and optional GitHub/demo links.
- `education` and `certifications` — academic and learning details.

Keep project links empty (`""`) until you have a public repository or demo. Only list tools and experience you can confidently explain in an interview.

## Publish it free
You can publish this static site using GitHub Pages:
1. Create a GitHub repository, for example `surendra-portfolio`.
2. Upload all files and folders while preserving the structure.
3. In the repository, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. GitHub will provide your public portfolio URL after deployment.

You can also deploy the folder using Netlify or Vercel as a static site.

## Before publishing — review
- Confirm that your employment title and dates match your final resume and employment records.
- Add your resume PDF and verify the download/open link.
- Add project GitHub links only if those repositories are public and contain the relevant work.
- Consider whether you want your phone number publicly visible. Remove it from `content.js` if you prefer email-only contact.
- Add a real profile photo only if you want one; the current initials avatar is a placeholder design.
