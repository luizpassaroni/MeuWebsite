import { readFile, writeFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { App } from '../src/App';
import { BioApp } from '../src/BioApp';

// Ship real content, not an empty SPA shell, to crawlers and no-JS browsers.
for (const [path, page] of [['dist/index.html', <App />], ['dist/bio/index.html', <BioApp />]] as const) {
  const template = await readFile(path, 'utf8');
  await writeFile(path, template.replace('<div id="root"></div>', `<div id="root">${renderToString(page)}</div>`));
  console.log(`Pre-rendered ${path}`);
}
