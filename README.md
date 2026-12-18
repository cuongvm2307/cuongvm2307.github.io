# cuongvm2307.github.io

Personal homepage — Senior Unity Developer · AI-augmented engineer.

- Homepage copy (VI/EN), skills, experience, projects: `src/home/content.ts`
- Homepage layout: `src/home/HomePage.tsx` (hero canvas: `NeuralCanvas.tsx`, agent terminal: `AgentTerminal.tsx`)
- Policy / Terms page: `/policy` (`src/components/PolicyTermsSection.tsx`)

## Develop

```bash
npm install
npm run dev        # opens /index.dev.html
```

## Publish to GitHub Pages

```bash
npm run deploy     # builds and writes index.html, policy/index.html and assets/ at the repo root
```

Then commit and push to `main`.
