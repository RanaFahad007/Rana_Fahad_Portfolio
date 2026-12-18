# Rana Muhammad Fahad — React portfolio

Use Node 22 or newer. Run npm ci and npm run build. Serve dist with python -m http.server 8080 --directory dist and open http://localhost:8080.

The build renders the initial HTML, bundles React, verifies local assets and section links, and checks project slugs against repositories.json. Deploy the contents of dist to a static host. Change the Open Graph image URL in assets/index.html if switching domains.

Projects.jsx contains curated projects. The repository directory requests up to 100 public repositories for RanaFahad007 when the directory first opens and falls back to repositories.json. No GitHub token is used. Edit Profile.jsx for skills, studies and certifications, and main.jsx for contact details. Profile images, project previews and the CV come from the public Fahad-Portfolio repository. The glass illustrations are decorative renders. Contact links open the visitor's own apps.
Open a project and use Copy link to share it from your deployed domain. Arrow keys move within the current filter. Direct links open the full collection.
