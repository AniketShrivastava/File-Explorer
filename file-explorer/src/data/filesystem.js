let _uid = 1000;
export const uid = () => `node_${_uid++}`;

export const INITIAL_FS = {
  id: 'root',
  name: 'This PC',
  type: 'folder',
  children: [
    {
      id: 'desktop',
      name: 'Desktop',
      type: 'folder',
      children: [
        {
          id: 'proj',
          name: 'Projects',
          type: 'folder',
          children: [
            {
              id: 'proj1',
              name: 'portfolio-site',
              type: 'folder',
              children: [
                { id: 'p1i1', name: 'index.html', type: 'file', ext: 'html', size: 4321, modified: '2025-04-15T09:12:00Z', content: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Portfolio</title>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <header>\n    <h1>John Doe</h1>\n    <nav>\n      <a href="#about">About</a>\n      <a href="#work">Work</a>\n      <a href="#contact">Contact</a>\n    </nav>\n  </header>\n  <main id="app"></main>\n  <script src="app.js"></script>\n</body>\n</html>' },
                { id: 'p1i2', name: 'styles.css', type: 'file', ext: 'css', size: 2180, modified: '2025-04-14T11:30:00Z', content: '/* Portfolio Styles */\n:root {\n  --primary: #0078d4;\n  --bg: #ffffff;\n  --text: #202020;\n}\n\nbody {\n  margin: 0;\n  font-family: "Segoe UI", sans-serif;\n  background: var(--bg);\n  color: var(--text);\n}\n\nheader {\n  padding: 1rem 2rem;\n  background: var(--primary);\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}' },
                { id: 'p1i3', name: 'app.js', type: 'file', ext: 'js', size: 8740, modified: '2025-04-16T14:00:00Z', content: '// Portfolio Application\nconst state = {\n  projects: [],\n  filter: "all",\n};\n\nasync function fetchProjects() {\n  const res = await fetch("/api/projects");\n  state.projects = await res.json();\n  render();\n}\n\nfunction render() {\n  const app = document.getElementById("app");\n  app.innerHTML = state.projects\n    .filter(p => state.filter === "all" || p.category === state.filter)\n    .map(p => `<div class="card"><h3>${p.title}</h3><p>${p.desc}</p></div>`)\n    .join("");\n}\n\ndocument.addEventListener("DOMContentLoaded", fetchProjects);' },
                { id: 'p1i4', name: 'README.md', type: 'file', ext: 'md', size: 1024, modified: '2025-04-10T08:00:00Z', content: '# Portfolio Site\n\nA personal portfolio website built with vanilla HTML, CSS, and JavaScript.\n\n## Features\n- Responsive design\n- Project showcase\n- Contact form\n- Dark mode support\n\n## Setup\n```bash\nnpm install\nnpm run dev\n```\n\n## Deployment\nDeploy to any static hosting provider (Netlify, Vercel, GitHub Pages).' },
              ],
            },
            {
              id: 'proj2',
              name: 'api-server',
              type: 'folder',
              children: [
                { id: 'p2i1', name: 'server.js', type: 'file', ext: 'js', size: 12340, modified: '2025-04-20T10:00:00Z', content: 'const express = require("express");\nconst cors = require("cors");\nconst app = express();\n\napp.use(cors());\napp.use(express.json());\n\n// Routes\napp.get("/api/projects", (req, res) => {\n  res.json(projects);\n});\n\napp.post("/api/projects", (req, res) => {\n  const project = { id: Date.now(), ...req.body };\n  projects.push(project);\n  res.status(201).json(project);\n});\n\nconst PORT = process.env.PORT || 3000;\napp.listen(PORT, () => console.log(`Server running on port ${PORT}`));' },
                { id: 'p2i2', name: 'package.json', type: 'file', ext: 'json', size: 892, modified: '2025-04-18T09:00:00Z', content: '{\n  "name": "api-server",\n  "version": "1.0.0",\n  "description": "REST API server",\n  "main": "server.js",\n  "scripts": {\n    "start": "node server.js",\n    "dev": "nodemon server.js",\n    "test": "jest"\n  },\n  "dependencies": {\n    "express": "^4.18.0",\n    "cors": "^2.8.5",\n    "dotenv": "^16.0.0"\n  },\n  "devDependencies": {\n    "nodemon": "^3.0.0",\n    "jest": "^29.0.0"\n  }\n}' },
                { id: 'p2i3', name: '.env', type: 'file', ext: 'env', size: 128, modified: '2025-04-18T09:00:00Z', content: 'PORT=3000\nDATABASE_URL=postgresql://localhost:5432/mydb\nJWT_SECRET=your-secret-key-here\nNODE_ENV=development' },
              ],
            },
          ],
        },
        { id: 'd2', name: 'notes.txt', type: 'file', ext: 'txt', size: 512, modified: '2025-04-22T16:00:00Z', content: 'Meeting Notes - April 22\n========================\n\n1. Discussed Q2 roadmap with the team\n2. Agreed to prioritize mobile responsiveness\n3. Need to review authentication flow\n4. Schedule code review for Friday\n\nAction Items:\n- [ ] Update design mockups\n- [ ] Write unit tests for API endpoints\n- [ ] Deploy staging environment' },
        { id: 'd3', name: 'screenshot.png', type: 'file', ext: 'png', size: 1048576, modified: '2025-04-21T12:00:00Z', content: '[PNG Image — 1920×1080 pixels, 1.0 MB]' },
      ],
    },
    {
      id: 'documents',
      name: 'Documents',
      type: 'folder',
      children: [
        {
          id: 'work',
          name: 'Work',
          type: 'folder',
          children: [
            { id: 'w1', name: 'Q1 Report.xlsx', type: 'file', ext: 'xlsx', size: 245760, modified: '2025-03-31T17:00:00Z', content: '[Excel Spreadsheet — Q1 Financial Report\n\nSheets: Summary, Revenue, Expenses, Forecast\n\nTotal Revenue: $142,500\nTotal Expenses: $98,320\nNet Profit: $44,180]' },
            { id: 'w2', name: 'Product Roadmap.pptx', type: 'file', ext: 'pptx', size: 3145728, modified: '2025-04-05T10:00:00Z', content: '[PowerPoint Presentation — 24 slides\n\nContents:\n1. Executive Summary\n2. Current State Analysis\n3. Q2 Goals & Milestones\n4. Feature Breakdown\n5. Resource Allocation\n6. Timeline\n7. Risk Assessment]' },
            { id: 'w3', name: 'contracts', type: 'folder', children: [
              { id: 'w3a', name: 'vendor-agreement.pdf', type: 'file', ext: 'pdf', size: 524288, modified: '2025-02-15T09:00:00Z', content: '[PDF Document — Vendor Service Agreement\n\nThis agreement is between Acme Corp and TechVendor Inc.\nEffective Date: February 1, 2025\nTerm: 12 months\n\nServices covered: Software licensing, support, and maintenance.]' },
              { id: 'w3b', name: 'nda-template.docx', type: 'file', ext: 'docx', size: 32768, modified: '2025-01-10T14:00:00Z', content: '[Word Document — Non-Disclosure Agreement Template\n\nNON-DISCLOSURE AGREEMENT\n\nThis Non-Disclosure Agreement ("Agreement") is entered into as of [DATE] between [PARTY A] and [PARTY B]...]' },
            ]},
          ],
        },
        {
          id: 'personal',
          name: 'Personal',
          type: 'folder',
          children: [
            { id: 'pers1', name: 'resume.pdf', type: 'file', ext: 'pdf', size: 204800, modified: '2025-04-01T11:00:00Z', content: '[PDF — Resume / CV\n\nJohn Doe\nSoftware Engineer\n\nExperience: 5+ years in full-stack development\nSkills: React, Node.js, TypeScript, Python, AWS\nEducation: B.S. Computer Science]' },
            { id: 'pers2', name: 'budget-2025.xlsx', type: 'file', ext: 'xlsx', size: 65536, modified: '2025-04-10T08:30:00Z', content: '[Excel — Personal Budget 2025\n\nMonthly Budget Tracker\nIncome: $6,500\nFixed Expenses: $2,800\nVariable Expenses: $1,200\nSavings Target: $2,500]' },
          ],
        },
        { id: 'doc1', name: 'ideas.md', type: 'file', ext: 'md', size: 2048, modified: '2025-04-20T20:00:00Z', content: '# Ideas & Brainstorming\n\n## App Ideas\n- [ ] Local-first note-taking app with sync\n- [ ] CLI tool for managing dotfiles\n- [ ] Browser extension for tab grouping\n\n## Blog Post Topics\n- "Why I switched from Webpack to Vite"\n- "Building accessible modals in React"\n- "TypeScript patterns I use daily"\n\n## Learning Goals\n- Deep dive into WebAssembly\n- Learn Rust fundamentals\n- Contribute to an OSS project' },
      ],
    },
    {
      id: 'downloads',
      name: 'Downloads',
      type: 'folder',
      children: [
        { id: 'dl1', name: 'vscode-1.88.0.exe', type: 'file', ext: 'exe', size: 94371840, modified: '2025-04-18T14:22:00Z', content: '[Executable — VS Code 1.88.0 installer for Windows]' },
        { id: 'dl2', name: 'node-v20.11.0.msi', type: 'file', ext: 'msi', size: 30408704, modified: '2025-04-10T10:00:00Z', content: '[Windows Installer — Node.js v20.11.0 LTS]' },
        { id: 'dl3', name: 'figma-design-kit.zip', type: 'file', ext: 'zip', size: 15728640, modified: '2025-04-08T16:40:00Z', content: '[ZIP Archive — Figma Design System Kit\n\nContents:\n- components/\n- icons/\n- color-tokens.json\n- typography-guide.pdf\n- README.md]' },
        { id: 'dl4', name: 'wallpaper-4k.jpg', type: 'file', ext: 'jpg', size: 8388608, modified: '2025-04-05T09:15:00Z', content: '[JPEG Image — 4K Wallpaper, 3840×2160 pixels, 8.0 MB]' },
      ],
    },
    {
      id: 'pictures',
      name: 'Pictures',
      type: 'folder',
      children: [
        {
          id: 'pic1',
          name: 'Vacation 2024',
          type: 'folder',
          children: [
            { id: 'v1', name: 'IMG_0001.jpg', type: 'file', ext: 'jpg', size: 4194304, modified: '2024-08-10T10:00:00Z', content: '[JPEG — 12MP photo, 4000×3000 pixels]' },
            { id: 'v2', name: 'IMG_0002.jpg', type: 'file', ext: 'jpg', size: 5242880, modified: '2024-08-10T10:05:00Z', content: '[JPEG — 12MP photo, 4000×3000 pixels]' },
            { id: 'v3', name: 'panorama.jpg', type: 'file', ext: 'jpg', size: 12582912, modified: '2024-08-11T16:30:00Z', content: '[JPEG — Panorama, 8000×3000 pixels, 12 MB]' },
          ],
        },
        { id: 'pic2', name: 'profile-photo.png', type: 'file', ext: 'png', size: 524288, modified: '2025-01-15T12:00:00Z', content: '[PNG — Profile Photo, 800×800 pixels]' },
      ],
    },
    {
      id: 'music',
      name: 'Music',
      type: 'folder',
      children: [
        { id: 'm1', name: 'playlist-chill.mp3', type: 'file', ext: 'mp3', size: 9437184, modified: '2025-03-10T20:00:00Z', content: '[MP3 Audio — 6:32 duration, 192kbps]' },
        { id: 'm2', name: 'workout-mix.mp3', type: 'file', ext: 'mp3', size: 11534336, modified: '2025-03-15T07:00:00Z', content: '[MP3 Audio — 8:04 duration, 320kbps]' },
      ],
    },
  ],
};
