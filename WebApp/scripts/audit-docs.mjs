import { readFile, readdir, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const toPosix = value => value.split(path.sep).join('/');

async function walkMarkdown(directory, excluded, relative = '') {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const current = relative ? relative + '/' + entry.name : entry.name;
    if (entry.isDirectory() && excluded.has(entry.name)) continue;
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) found.push(...await walkMarkdown(path.join(directory, entry.name), excluded, current));
    else if (/\.(md|markdown|mdown)$/i.test(entry.name)) found.push(current);
  }
  return found;
}

function isValidRelativeMarkdown(value) {
  return typeof value === 'string'
    && value === path.posix.normalize(value)
    && !path.isAbsolute(value)
    && !value.startsWith('../')
    && /\.(md|markdown|mdown)$/i.test(value);
}

async function main() {
  const errors = [];
  const warnings = [];
  const manifestPath = path.join(root, 'scripts', 'docs-manifest.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const documents = Array.isArray(manifest.documents) ? manifest.documents : [];
  const allowedClasses = new Set(['CANONICO', 'DA_MERGE', 'EVIDENZA', 'SUPERATO', 'STORICO']);
  const registry = new Map();

  if (manifest.freezeNewMarkdown !== true) errors.push('Il congelamento dei nuovi Markdown deve essere attivo.');

  for (const document of documents) {
    if (!isValidRelativeMarkdown(document.path)) {
      errors.push('Percorso manifesto non valido: ' + String(document.path));
      continue;
    }
    if (registry.has(document.path)) errors.push('Documento duplicato nel manifesto: ' + document.path);
    if (!allowedClasses.has(document.classification)) errors.push('Classe non valida per ' + document.path);
    if (typeof document.strict !== 'boolean') errors.push('Campo strict mancante per ' + document.path);
    registry.set(document.path, document);
  }

  const excluded = new Set(manifest.excludedDirectories || []);
  const found = (await walkMarkdown(root, excluded)).sort();
  for (const file of found) if (!registry.has(file)) errors.push('Markdown non registrato: ' + file);
  for (const file of registry.keys()) if (!found.includes(file)) errors.push('Markdown registrato ma mancante: ' + file);

  const sourceMapPath = path.join(root, manifest.sourceMap || '');
  const sourceMap = JSON.parse(await readFile(sourceMapPath, 'utf8'));
  const mapped = new Set();
  for (const entry of sourceMap.entries || []) {
    if (mapped.has(entry.source)) errors.push('Sorgente duplicata nella mappa: ' + entry.source);
    mapped.add(entry.source);
    const registered = registry.get(entry.source);
    if (!registered) errors.push('Sorgente non registrata nella mappa: ' + entry.source);
    else if (registered.classification !== entry.classification)
      errors.push('Classe incoerente tra manifesto e mappa: ' + entry.source);
    if (!registry.has(entry.destination)) errors.push('Destinazione non registrata: ' + entry.destination);
  }

  let checkedLinks = 0;
  let legacyFileUris = 0;
  for (const file of found.filter(value => registry.has(value))) {
    const document = registry.get(file);
    const absoluteFile = path.join(root, file);
    const text = await readFile(absoluteFile, 'utf8');
    if (!text.match(/^#\s+/)) {
      const message = file + ': titolo H1 mancante';
      (document.strict ? errors : warnings).push(message);
    }

    const fileUriMatches = text.match(/file:\/\/\//gi) || [];
    if (fileUriMatches.length) {
      legacyFileUris += fileUriMatches.length;
      const message = file + ': ' + fileUriMatches.length + ' riferimenti file URI ereditati';
      (document.strict ? errors : warnings).push(message);
    }

    for (const [index, line] of text.split(/\r?\n/).entries()) {
      for (const match of line.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
        const raw = match[1].replace(/^<|>$/g, '');
        if (/^(https?:|mailto:|tel:|data:|#)/i.test(raw)) continue;
        if (/^file:/i.test(raw)) continue;
        checkedLinks++;
        let decoded;
        try {
          decoded = decodeURIComponent(raw);
        } catch {
          (document.strict ? errors : warnings).push(file + ':' + (index + 1) + ': URL non decodificabile');
          continue;
        }
        const target = decoded.split('#')[0];
        if (!target) continue;
        const absoluteTarget = path.resolve(path.dirname(absoluteFile), target);
        const relativeTarget = toPosix(path.relative(root, absoluteTarget));
        if (relativeTarget.startsWith('../') || path.isAbsolute(relativeTarget)) {
          (document.strict ? errors : warnings).push(file + ':' + (index + 1) + ': riferimento fuori WebApp ' + raw);
          continue;
        }
        try {
          await lstat(absoluteTarget);
        } catch {
          (document.strict ? errors : warnings).push(file + ':' + (index + 1) + ': destinazione mancante ' + raw);
        }
      }
    }
  }

  if (warnings.length) {
    console.warn('Avvisi documentali: ' + warnings.length + ' (debito ereditato non bloccante)');
    for (const warning of warnings.slice(0, 30)) console.warn('- ' + warning);
    if (warnings.length > 30) console.warn('- altri ' + (warnings.length - 30) + ' avvisi non mostrati');
  }

  if (errors.length) {
    console.error('Errori documentali: ' + errors.length);
    for (const error of errors) console.error('- ' + error);
    process.exitCode = 1;
    return;
  }

  console.log(
    'Documentazione verificata: ' + found.length
      + ' Markdown registrati, ' + checkedLinks
      + ' collegamenti locali controllati, ' + legacyFileUris
      + ' riferimenti file URI ereditati tracciati.'
  );
}

main().catch(error => {
  console.error('Controllo documentale non completato: ' + error.message);
  process.exitCode = 1;
});
