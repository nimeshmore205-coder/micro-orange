# microOrange Console

A polished static console for privacy operations, consent lifecycle management, data subject rights, audit visibility, and notification workflows. The experience is designed to stay visually consistent while remaining easy to deploy on Vercel.

## Features
- Secure-looking dashboard for compliance and privacy KPIs
- Consent, workflow, and rights request management screens
- Audit trail and violation tracking pages
- Responsive static experience with accessible navigation and forms

## Folder Structure
```text
/
├── index.html
├── login.html
├── dashboard.html
├── consent.html
├── consent-workflows.html
├── consent-removal.html
├── application-workflows.html
├── audit-logs.html
├── exercise-rights.html
├── notifications.html
├── privacy-violations.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── assets/
│   ├── images/
│   └── icons/
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── vercel.json
└── README.md
```

## Installation
No package installation is required. This project is a static site.

## Running Locally
```bash
python -m http.server 8000
```
Then open http://localhost:8000/.

## Deploying on Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Select the repository root as the project root.
4. Deploy with the default static settings.
