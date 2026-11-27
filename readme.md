# Jesse Njoroge Ngahu: Portfolio

## Run locally (VS Code)
1. Open the `portfolio` folder in VS Code (File > Open Folder).
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
   (Or just double-click `index.html`.)

## Add your content
- Photo: `images/profile.jpg`. Project screenshots: `images/project1.jpg` to `project4.jpg`.
- CV: put your PDF at `assets/Jesse-Njoroge-CV.pdf`.
- Certificates: add files to `certificates/` and list them in `CONFIG.certificates` in `js/script.js`.
- GitHub/LinkedIn: replace `[INSERT ...]` in `index.html` (search the file).
- Projects, skills, experience, form service: edit `CONFIG` at the top of `js/script.js`.

## Publish on GitHub Pages
1. Create a GitHub repo (e.g. `portfolio`) and upload all files, keeping `index.html` at the root.
2. Repo **Settings > Pages > Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`.
3. Save. Your site goes live at `https://<username>.github.io/portfolio/` in a minute or two.
