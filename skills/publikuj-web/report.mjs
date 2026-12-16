// Převod jednoduchého reportu v Markdownu na statickou HTML stránku ve
// vzhledu projektového webu (`project-*` třídy z `ui/theme.css`). Podporuje
// jen podmnožinu Markdownu, kterou reporty skutečně používají: nadpisy
// #/##/###, odstavce, tučné a inline kód, odrážkové seznamy a tabulky.
// Žádná závislost navíc — report je statický a nepotřebuje React/Babel.

const escape = text => text.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function renderInline(text) {
  return escape(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function renderTable(lines) {
  const rows = lines
    .map(line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim()))
    .filter((_, i) => i !== 1); // vynech oddělovací řádek "---|---"
  const [head, ...body] = rows;
  const th = head.map(cell => `<th>${renderInline(cell)}</th>`).join('');
  const tr = body.map(cells => `<tr>${cells.map(cell => `<td>${renderInline(cell)}</td>`).join('')}</tr>`).join('\n');
  return `<div class="project-report-table-scroll"><table>\n<thead><tr>${th}</tr></thead>\n<tbody>\n${tr}\n</tbody>\n</table></div>`;
}

function renderList(lines) {
  const items = lines.map(line => `<li>${renderInline(line.replace(/^[-*]\s+/, ''))}</li>`).join('\n');
  return `<ul>\n${items}\n</ul>`;
}

function renderBlock(block) {
  const lines = block.split('\n');
  const heading = lines[0].match(/^(#{1,3})\s+(.*)$/);
  if (heading && lines.length === 1) {
    const level = heading[1].length + 1; // report h1 je titulek stránky, obsah začíná na h2
    return `<h${level}>${renderInline(heading[2])}</h${level}>`;
  }
  if (lines.every(line => line.trim().startsWith('|'))) return renderTable(lines);
  if (lines.every(line => /^[-*]\s+/.test(line.trim()))) return renderList(lines.map(line => line.trim()));
  return `<p>${renderInline(lines.join(' '))}</p>`;
}

function markdownToHtml(markdown) {
  const blocks = markdown.trim().split(/\n{2,}/).filter(Boolean);
  return blocks.map(renderBlock).join('\n');
}

/** Titulek reportu je první `# Nadpis`; zbytek je tělo. */
function splitTitle(markdown) {
  const match = markdown.trim().match(/^#\s+(.*)\n?([\s\S]*)$/);
  return match ? { title: match[1].trim(), body: match[2] } : { title: 'Report', body: markdown };
}

function reportHeader(root, project) {
  return [
    '<header class="project-header">',
    `<a class="project-name" href="${root}index.html">${escape(project)}</a>`,
    '<nav aria-label="Projekt">',
    `<a href="${root}index.html">Přehled</a>`,
    `<a href="${root}pages/index.html" aria-current="location">Stránky</a>`,
    `<a href="${root}ui-kit-docs/index.html">UI kit</a>`,
    '</nav>',
    `<a class="project-catalog" href="${root}../index.html">Všechny projekty</a>`,
    '</header>',
  ].join('\n');
}

/**
 * Vygeneruje statickou HTML stránku reportu ve vzhledu projektu.
 * `pageHref` je relativní odkaz na popisovaný prototyp (z `pages/`).
 */
export function renderReport({ markdown, project, pageHref }) {
  const { title, body } = splitTitle(markdown);
  return `<!doctype html>
<!-- Generuje project-web.mjs ze stejnojmenného .md reportu -->
<html lang="cs">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)} · ${escape(project)}</title>
    <link rel="stylesheet" href="../ui/theme.css">
  </head>
  <body>
    ${reportHeader('../', project)}
    <main class="project-main">
      <h1>${escape(title)}</h1>
      <p class="project-intro">Report ke stránce <a href="./${escape(pageHref)}">${escape(pageHref)}</a>.</p>
      <div class="project-panel project-report">
${markdownToHtml(body)}
      </div>
    </main>
  </body>
</html>
`;
}
