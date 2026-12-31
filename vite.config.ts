import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';
import {
  EXTRA_STATIC_REDIRECT_PATHS,
  ROUTE_SEO_MAP,
  SITE_ORIGIN,
} from './src/data/routeMeta.ts';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml(
  templateHtml: string,
  title: string,
  description: string,
  canonicalUrl: string,
  ogSiteName?: string,
  ogImageUrl?: string,
  indexable = true
): string {
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const safeUrl = escapeHtmlAttr(canonicalUrl);

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/i,
      `<link rel="canonical" href="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  if (ogSiteName) {
    const safeSiteName = escapeHtmlAttr(ogSiteName);
    html = html.replace(
      /<meta\s+property="og:site_name"[\s\S]*?\/>/i,
      `<meta property="og:site_name" content="${safeSiteName}" />`
    );
  }

  if (ogImageUrl) {
    const safeImage = escapeHtmlAttr(ogImageUrl);
    if (/<meta\s+property="og:image"[\s\S]*?\/>/i.test(html)) {
      html = html.replace(
        /<meta\s+property="og:image"[\s\S]*?\/>/i,
        `<meta property="og:image" content="${safeImage}" />`
      );
    } else {
      html = html.replace(
        /<\/head>/i,
        `    <meta property="og:image" content="${safeImage}" />\n  </head>`
      );
    }

    if (!ogImageUrl.endsWith('/og-unbroken-press-1200x630.png')) {
      html = html
        .replace(/\s*<meta\s+property="og:image:type"[\s\S]*?\/>/i, '')
        .replace(/\s*<meta\s+property="og:image:width"[\s\S]*?\/>/i, '')
        .replace(/\s*<meta\s+property="og:image:height"[\s\S]*?\/>/i, '');
    }

    if (/<meta\s+name="twitter:image"[\s\S]*?\/>/i.test(html)) {
      html = html.replace(
        /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
        `<meta name="twitter:image" content="${safeImage}" />`
      );
    } else {
      html = html.replace(
        /<\/head>/i,
        `    <meta name="twitter:image" content="${safeImage}" />\n  </head>`
      );
    }
  }

  if (!indexable) {
    html = html.replace(
      /<\/head>/i,
      `    <meta name="robots" content="noindex, nofollow" />\n  </head>`
    );
  }

  return html;
}

export default defineConfig(() => {
  return {
    base: '/',
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(process.env.GEMINI_API_KEY ?? ''),
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT_DIR, 'dist');
          const srcAssets = path.resolve(ROOT_DIR, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Emit per-wing static HTML entry points (including /ducks & /ducks/pond)
          // plus dist/404.html so GitHub Pages returns HTTP 200 with tailored
          // Facebook / OpenGraph share cards for every direct link.
          const indexPath = path.join(distDir, 'index.html');
          if (fs.existsSync(indexPath)) {
            const baseHtml = fs.readFileSync(indexPath, 'utf-8');

            for (const entry of Object.values(ROUTE_SEO_MAP)) {
              const slug = entry.path.replace(/^\/+|\/+$/g, '');
              if (!slug) continue;
              const routeDir = path.join(distDir, slug);
              fs.mkdirSync(routeDir, {recursive: true});
              const ogImageFullUrl = entry.ogImage
                ? entry.ogImage.startsWith('http')
                  ? entry.ogImage
                  : `${SITE_ORIGIN}${entry.ogImage}`
                : undefined;
              let routeHtml = buildRouteHtml(
                baseHtml,
                entry.title,
                entry.description,
                `${SITE_ORIGIN}${entry.path}`,
                entry.ogSiteName,
                ogImageFullUrl,
                entry.indexable !== false
              );
              if (slug === 'learning') {
                routeHtml = routeHtml.replace(
                  'class="bg-[#0C0D10] text-zinc-100 antialiased selection:bg-amber-500/30 selection:text-amber-100"',
                  'class="bg-[#F8FAFC] text-slate-900 antialiased selection:bg-emerald-500/20 selection:text-slate-900"'
                );
              } else if (slug === 'ducks' || slug === 'ducks/pond') {
                routeHtml = routeHtml
                  .replace(
                    /<\/head>/i,
                    `    <meta name="apple-mobile-web-app-title" content="Sandra's Duck Pond" />\n  </head>`
                  )
                  .replace(
                    'class="bg-[#0C0D10] text-zinc-100 antialiased selection:bg-amber-500/30 selection:text-amber-100"',
                    'data-standalone-store="ducks" class="bg-[#FAF6EE] text-[#143036] antialiased selection:bg-amber-300/40 selection:text-[#143036]"'
                  );
              }
              fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
            }

            for (const alias of EXTRA_STATIC_REDIRECT_PATHS) {
              const target = ROUTE_SEO_MAP[alias.targetKey] || ROUTE_SEO_MAP.home;
              const slug = alias.path.replace(/^\/+|\/+$/g, '');
              if (!slug) continue;
              const routeDir = path.join(distDir, slug);
              fs.mkdirSync(routeDir, {recursive: true});
              const targetOgImage = target.ogImage
                ? target.ogImage.startsWith('http')
                  ? target.ogImage
                  : `${SITE_ORIGIN}${target.ogImage}`
                : undefined;
              const routeHtml = buildRouteHtml(
                baseHtml,
                target.title,
                target.description,
                `${SITE_ORIGIN}${target.path}`,
                target.ogSiteName,
                targetOgImage,
                target.indexable !== false
              );
              fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
            }

            // SPA fallback so any deep GitHub Pages route refreshes cleanly with zero 404s
            fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(ROOT_DIR, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
    },
  };
});
