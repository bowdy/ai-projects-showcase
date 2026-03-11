import { execSync } from 'child_process';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

// Use Puppeteer via npx to capture screenshots
const sites = [
  { name: 'ai-agencies-directory', url: 'https://ai-agencies-directory-on1brce5c-rich-bowdlers-projects.vercel.app/' },
  { name: 'sfc-schools-heatmap', url: 'https://sfc-schools-heatmap.vercel.app/' },
  { name: 'discovery-call-prep', url: 'https://frontend-nine-mu-23.vercel.app/' },
  { name: 'claude-choo-choo', url: 'https://claude-choo-choo.vercel.app/' },
  { name: 'reddit-lead-finder', url: 'https://reddit-lead-finder-tool.vercel.app/' },
  { name: 'aeo-tool', url: 'https://aeo-tool-five.vercel.app/' },
  { name: 'digital-creator-club', url: 'https://manyforce-creator-club.vercel.app/' },
  { name: 'seo-saas', url: 'https://seo-saas-pearl.vercel.app/' },
  { name: 'cold-email-calculator', url: 'https://cold-email-calculator.vercel.app/' },
  { name: 'quiz-project', url: 'https://quiz-project-sigma-two.vercel.app/' },
];

const outDir = join(process.cwd(), 'public', 'screenshots');
mkdirSync(outDir, { recursive: true });

for (const site of sites) {
  const outFile = join(outDir, `${site.name}.png`);
  console.log(`Capturing ${site.name}...`);
  try {
    // Use Chrome headless to capture screenshot
    execSync(
      `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --screenshot="${outFile}" --window-size=1280,720 --hide-scrollbars "${site.url}"`,
      { timeout: 30000, stdio: 'pipe' }
    );
    console.log(`  -> Saved ${outFile}`);
  } catch (e) {
    console.error(`  -> Failed: ${e.message}`);
  }
}

console.log('Done!');
