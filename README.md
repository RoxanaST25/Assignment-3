# Roxana Santana Toledo — UX220 Assignment 3

A static portfolio based on the Lab 7 Figma design: off-white background, blue italic headline, spacious editorial layout, parking prototype feature, and simple project rows. Built with AI assistance, semantic HTML and Tailwind CSS 4.

## Open in VS Code

The project is `/Users/mainuser/Desktop/Assignment-3`. Edit `index.html` for the homepage, `about.html` for the biography, and the three project HTML files for case studies. There is no framework or JavaScript routing.

The compiled `styles.css` is included, so VS Code’s Live Server can open `index.html` immediately. When changing Tailwind utilities or `src/input.css`, run:

```sh
npm install
npm run build
```

For the local preview and accessibility audit:

```sh
npm start
```

Open `http://127.0.0.1:5500`. The AXE audit is at `http://127.0.0.1:5500/tools/audit.html`; click **Run accessibility checks**. It uses the installed axe-core package against all five pages in light and dark mode. This tool requires the Node preview server, rather than Live Server.

## Theme and course requirements

- Tailwind theme tokens and fonts: `src/input.css`, using `@theme inline`.
- System appearance: `prefers-color-scheme: dark`; the initial theme follows browser preferences automatically. The footer also offers optional Light/Dark overrides for the current page.
- Semantic `nav` links to the work section, About page and contact section. Every project opens a real case study page.
- Responsive CSS Grid and Flexbox layouts, visible keyboard focus, a skip link, reduced-motion support, descriptive image text, and native controls.
- Original academic project media and verified individual/team contributions. No invented client work or results.
- AXE evidence belongs in `evidence/`. Automated results are a starting point; keyboard and screen reader review are still necessary.

## Publish on GitHub Pages

1. In VS Code Source Control, review, commit and push the project to `RoxanaST25/Assignment-3`.
2. On GitHub, go to **Settings → Pages**.
3. Select **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
4. Wait for the Pages deployment to succeed, then verify the published site. The expected address is `https://roxanast25.github.io/Assignment-3/`; it is not confirmed live until deployment completes.

All page and asset paths are relative so the GitHub Pages repository subdirectory works. The compiled CSS is committed; no build step is required on GitHub. `.nojekyll` lets Pages serve the files directly.

## Content and credit

- Parking prototype: Roxana’s original UX230 low-fidelity screens, retrieved from her previous portfolio. Wider concept development was collaborative.
- StyleSync: Roxana’s research contributions, one interview, branding and “My Style Evolution” poster.
- Clearpath: research, brainstorming and testing script by Roxana; the displayed interface is the team’s work.
- Lab 7 reference: user-supplied Figma screenshot. “Pause” and “Common Ground” examples are replaced by documented academic work.
- AI assisted implementation, wording organization, theme creation and accessibility checks. The source files remain editable for the student to review and understand.
