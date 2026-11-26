const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

test('inline module of importazione assistita has valid syntax', () => {
    const htmlPath = path.resolve(__dirname, '..', 'importazione_assistita.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    const marker = '<script type="module">';
    const start = html.indexOf(marker);
    const end = html.indexOf('</script>', start);
    assert.notEqual(start, -1, 'module script missing');
    assert.notEqual(end, -1, 'module script closing tag missing');
    const source = html
        .slice(start + marker.length, end)
        .split(/\r?\n/)
        .filter(line => !line.trimStart().startsWith('import '))
        .join('\n');
    new vm.Script(`(function () {${source}\n})`);
});

test('local ingestion lab has no DNR tenant or source-channel fallback', () => {
    const htmlPath = path.resolve(__dirname, '..', '..', 'tools', 'local-ingestion-lab.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.doesNotMatch(html, /id="tenant"[^>]*value="DNR"/i);
    assert.match(html, /id="tenant"[^>]*required/i);
    assert.match(html, /source_channel:\$\('sourceChannel'\)\.value\.trim\(\)\|\|null/);
    assert.match(html, /id="newTenant"/);
    assert.match(html, /new_tenant:\$\('newTenant'\)\.checked/);
    assert.match(html, /Procedura committente e formato/);
    assert.match(html, /Non certificato: nessun pulsante operativo/);
    assert.match(html, /data-group="document_candidates"/);
    assert.match(html, /Originale locale:/);
    assert.match(html, /document_candidates/);
    assert.match(html, /Il codice punto non è presente nel documento/);
    assert.match(html, /save-identity-mapping/);
});

test('classic ingestion UI never invents DNR for a missing tenant', () => {
    const htmlPath = path.resolve(__dirname, '..', 'elaborazione.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.doesNotMatch(html, /tenant\s*=\s*['"]DNR['"]/);
    assert.doesNotMatch(html, /tenant\s*\|\|\s*['"]DNR['"]/);
    assert.doesNotMatch(html, /activeTenant['"]\)\s*\|\|\s*['"]DNR['"]/);
});

test('local ingestion comparison classifies semantic differences without writes', () => {
    const htmlPath = path.resolve(__dirname, '..', '..', 'tools', 'local-ingestion-lab.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.match(html, /provinceAliases=\{PD:'PADOVA'/);
    assert.match(html, /status:'NUOVO_DA_PDF',action:'ADD'/);
    assert.match(html, /status:'SOLO_LOGIDESK',action:'KEEP_EXISTING'/);
    assert.match(html, /status:'CONFLITTO',action:'REVIEW'/);
    assert.match(html, /data-field-decision/);
    assert.match(html, /Proponi tutti i dati della riga/);
    assert.match(html, /Mantieni tutta la riga/);
    assert.match(html, /Cellulare trovato nel referente/);
    assert.match(html, /Salva questo punto/);
    assert.match(html, /Salva tutte le decisioni nella sessione locale/);
    assert.match(html, /merge_decisions/);
    assert.match(html, /Zero scritture/);
});

test('local ingestion comparison module has valid syntax', () => {
    const htmlPath = path.resolve(__dirname, '..', '..', 'tools', 'local-ingestion-lab.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    const marker = '<script type="module">';
    const start = html.indexOf(marker);
    const end = html.indexOf('</script>', start);
    assert.notEqual(start, -1, 'comparison module missing');
    assert.notEqual(end, -1, 'comparison module closing tag missing');
    const source = html
        .slice(start + marker.length, end)
        .split(/\r?\n/)
        .filter(line => !line.trimStart().startsWith('import '))
        .join('\n');
    new vm.Script(`(function () {${source}\n})`);
});
