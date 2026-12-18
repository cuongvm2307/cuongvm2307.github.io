// Builds the Vite app and publishes it to the repo root for GitHub Pages.
// Source entry: index.dev.html  ->  published: index.html + policy/index.html + assets/
import { execSync } from 'node:child_process';
import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';

execSync('npx vite build', { stdio: 'inherit' });

const html = readFileSync('dist/index.dev.html', 'utf8');
for (const f of readdirSync('assets')) {
  if (/^index[.-].*\.(js|css)$/.test(f)) rmSync(`assets/${f}`);
}
cpSync('dist/assets', 'assets', { recursive: true });
writeFileSync('index.html', html);

mkdirSync('policy', { recursive: true });
const policyTitle = 'Policy / Terms of Use | Cuong VM';
writeFileSync('policy/index.html', html.replace(/<title>[\s\S]*?<\/title>/, `<title>${policyTitle}</title>`));
console.log('Published to index.html, policy/index.html and assets/');
