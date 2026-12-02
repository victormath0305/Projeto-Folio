import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteIntoTemplate(template, appHtml, meta) {
  let out = template;

  // 1. Injeta HTML real pré-renderizado dentro de <div id="root">
  out = out.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  // 2. Atualiza <title>
  out = out.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(meta.title)}</title>`
  );

  // 3. Atualiza meta description
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  // 4. Atualiza canonical
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`
  );

  // 5. Atualiza Open Graph e Twitter Cards
  out = out.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(meta.canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  // 6. Atualiza JSON-LD estruturado exclusivo da rota
  out = out.replace(
    /<script\s+type="application\/ld\+json"\s+id="folio-structured-data">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json" id="folio-structured-data">${JSON.stringify(
      meta.jsonLd
    )}</script>`
  );

  return out;
}

async function runPrerender() {
  console.log('[FOLIO SSG] Compilando módulo SSR para pré-renderização...');
  execSync(
    'npx vite build --ssr src/entry-ssr.tsx --outDir dist-ssr --logLevel warn',
    { cwd: rootDir, stdio: 'inherit' }
  );

  const templatePath = path.join(distDir, 'index.html');
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryPath = path.join(ssrDir, 'entry-ssr.js');
  const { PRERENDER_ROUTES, renderRoute } = await import(
    pathToFileURL(ssrEntryPath).href
  );

  for (const route of PRERENDER_ROUTES) {
    const { html, meta } = renderRoute(route);
    const fullHtml = injectRouteIntoTemplate(templateHtml, html, meta);

    if (route === 'landing') {
      fs.writeFileSync(templatePath, fullHtml, 'utf-8');
    } else {
      const routeDir = path.join(distDir, route);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), fullHtml, 'utf-8');
    }
  }

  // Remove diretório temporário dist-ssr após gerar os HTMLs estáticos em dist/
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(
    `[FOLIO SSG] Pré-renderização concluída com sucesso: ${PRERENDER_ROUTES.length} rotas públicas geradas em dist/.`
  );
}

runPrerender().catch((err) => {
  console.error('[FOLIO SSG] Erro durante pré-renderização:', err);
  process.exit(1);
});
