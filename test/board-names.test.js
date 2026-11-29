// The name box of a board: names in use said and listed (BRD-28, BRD-31), deleted names free again,
// with their drawing brought back or replaced (BRD-30, BRD-32), in the session and after a show file is opened again.
const { ok, open, serve, nameBox, popGone } = require('./_util');
(async () => {
  const { srv, url } = await serve();
  const { page, pen, done } = await open({ url });
  const ev = (f, a) => page.evaluate(f, a);
  const text = () => ev(() => PB.serialize());
  const tokens = async () => ((await text()).match(/\{BOARD [^}]*\}/g) || []).join(' ');
  const strokes = nm => ev(nm => { const B = PB.S.boards.get(nm); return B ? B.strokes.length : -1; }, nm);
  const fig = nm => page.locator('.page.facing .board', { has: page.locator('.bname', { hasText: new RegExp('^' + nm + '$') }) });
  const aid = () => ev(() => { const b = document.querySelector('#pop .bnames'); return b ? b.innerText.replace(/\s+/g, ' ').trim() : ''; });
  const addBtn = () => page.locator('#pop .btn.pri');
  const plus = async () => { await page.locator('.page.facing .addboard').first().click(); await nameBox(page); };
  const typeName = async nm => { await page.locator('#pop input').fill(nm); await page.waitForTimeout(30); };
  const shown = nm => page.waitForFunction(nm => Array.from(document.querySelectorAll('.page.facing .bname')).some(n => n.textContent === nm), nm);

  await ev(() => PB.startMemory('## Scena 1\n\nANNA: Ciao.\n{BOARD Pianta}\n{BOARD Sala A}\n', {}));
  await shown('Sala A');
  const s = await fig('Pianta').locator('svg').boundingBox();
  for (const dy of [40, 90]) await pen([[s.x + 40, s.y + dy], [s.x + 120, s.y + dy + 20], [s.x + 200, s.y + dy]]);
  ok(await strokes('Pianta') === 2, 'two strokes are drawn on "Pianta"');

  // BRD-31: what matches is listed with its page; BRD-28: a name in use is said, and not swapped for another
  await plus();
  ok(await aid() === '', 'the box opened with its own name lists nothing');
  await typeName('pian');
  ok(/In use Pianta · 1/.test(await aid()) && !(await addBtn().isDisabled()), 'typing part of a name lists the board in use that holds it, with its page: ' + await aid());
  await typeName('sala a');
  ok(/In use Sala A · 1/.test(await aid()) && !/Taken/.test(await aid()), 'without regard to case, and a name that differs in case is not taken (BRD-29)');
  await typeName('Pianta');
  ok(/^Taken: on page 1/.test(await aid()) && await addBtn().isDisabled(), 'the exact name in use says "Taken: on page 1" and greys "Add board": ' + await aid());
  await page.keyboard.press('Enter'); await page.waitForTimeout(50);
  ok(await page.locator('#pop').isVisible() && await tokens() === '{BOARD Pianta} {BOARD Sala A}', 'Enter does nothing while the name is taken');
  await page.mouse.click(5, 300); await popGone(page);
  ok(await tokens() === '{BOARD Pianta} {BOARD Sala A}', 'a tap elsewhere adds nothing, and no "Board n" is made in its place');

  // BRD-5, BRD-32: a deleted board keeps its drawing, and its name is offered again
  await fig('Pianta').locator('.bname').click();
  await page.locator('#pop .btn.danger').click(); await popGone(page);
  ok(await tokens() === '{BOARD Sala A}' && await strokes('Pianta') === 2, 'deleting "Pianta" takes its token out and keeps its drawing');
  await plus();
  ok(/Deleted boards Pianta/.test(await aid()) && await page.locator('#pop input').inputValue() !== 'Pianta', 'the box lists "Pianta" under "Deleted boards", and the default name is another: ' + await aid());
  await page.locator('#pop .bng', { hasText: 'Pianta' }).click();
  ok(await page.locator('#pop input').inputValue() === 'Pianta' && /was deleted/.test(await aid()) && await page.locator('#pop .btn', { hasText: 'Bring back its drawing' }).isVisible(), 'a tap on it writes it in the box, which says it was deleted and offers "Bring back its drawing"');
  const h0 = await ev(() => PB.S.hist.length);
  await page.locator('#pop .btn', { hasText: 'Bring back its drawing' }).click(); await popGone(page); await shown('Pianta');
  ok(/\{BOARD Pianta\}/.test(await tokens()) && await strokes('Pianta') === 2 && await fig('Pianta').locator('.bstrokes path').count() === 2 && await ev(() => PB.S.hist.length) === h0 + 1, '"Bring back its drawing" puts the token back with the two strokes, in one undo step');
  await page.keyboard.press('Control+z'); await page.waitForTimeout(80);
  ok(await tokens() === '{BOARD Sala A}' && await strokes('Pianta') === 2, 'undo takes the token out again and the drawing stays kept');

  // a new board under a deleted name; undo gives the deleted drawing its name back
  await plus(); await typeName('Pianta');
  ok(/Add board” makes a new one/.test(await aid()) && !(await addBtn().isDisabled()), 'typed, the deleted name says a new board replaces the old drawing: ' + await aid());
  await page.keyboard.press('Enter'); await popGone(page); await shown('Pianta');
  ok(/\{BOARD Pianta\}/.test(await tokens()) && await strokes('Pianta') === 0, 'Enter makes a new, blank board under that name');
  await page.keyboard.press('Control+z'); await page.waitForTimeout(80);
  ok(await tokens() === '{BOARD Sala A}' && await strokes('Pianta') === 2, 'undo gives the deleted drawing its name back');
  await page.keyboard.press('Control+y'); await shown('Pianta');
  ok(await strokes('Pianta') === 0, 'redo, the new board again');
  await page.keyboard.press('Control+z'); await page.waitForTimeout(80);

  // BRD-30: a rename onto a name in use is refused in the box; onto a deleted name the two drawings change places
  await fig('Sala A').locator('.bname').click(); await page.waitForTimeout(50);
  ok(await aid() === '', 'the rename box opened on its own name lists nothing');
  await typeName('Pianta');
  ok(/was deleted\. This board takes the name; the deleted drawing is kept as “Sala A”/.test(await aid()), 'renaming onto a deleted name says where the deleted drawing goes: ' + await aid());
  await page.keyboard.press('Enter'); await popGone(page); await shown('Pianta');
  ok(await tokens() === '{BOARD Pianta}' && await strokes('Pianta') === 0 && await strokes('Sala A') === 2, 'the board takes the name, and the deleted drawing is kept under the old one');
  await plus();
  ok(/Deleted boards Sala A/.test(await aid()), 'which the add box now lists as deleted');
  await typeName('Cucina'); await page.keyboard.press('Enter'); await popGone(page); await shown('Cucina');
  await fig('Pianta').locator('.bname').click(); await page.waitForTimeout(50);
  await typeName('Cucina');
  ok(/^Taken: on page 1/.test(await aid()) && await page.locator('#pop .btn.pri').isDisabled(), 'a rename onto a name in use says it is taken and greys "Done"');
  await page.keyboard.press('Escape'); await popGone(page);
  ok(await tokens() === '{BOARD Pianta} {BOARD Cucina}' || await tokens() === '{BOARD Cucina} {BOARD Pianta}', 'and nothing is renamed');

  // BRD-32 in a show file: a drawing left in boards/ with no token is offered, read back and brought back
  const st = (await ev(() => PB.bundle(true))).boards.find(b => b.name === 'Sala A').strokes;
  const opened = await ev(async st => {
    const root = await navigator.storage.getDirectory(), fh = await root.getFileHandle('names.promptbook.zip', { create: true });
    const m = new Map([['script.md', new Blob(['ANNA: Ciao.\n{BOARD Uno}\n'])], ['config.json', new Blob(['{}'])],
      ['boards/uno.json', new Blob([JSON.stringify({ name: 'Uno', h: 750, strokes: [] })])], ['boards/vecchia.json', new Blob([JSON.stringify({ name: 'Vecchia', h: 750, strokes: st })])]]);
    const w = await fh.createWritable(); await w.write(await PB.buildZip(m)); await w.close();
    window.showOpenFilePicker = async () => [fh];
    return PB.openZipFile();
  }, st);
  await shown('Uno');
  ok(opened === true && await strokes('Vecchia') === -1, 'a show file opens without reading the drawing its script does not name');
  await plus();
  ok(/Deleted boards Vecchia/.test(await aid()), 'the add box lists it as deleted all the same: ' + await aid());
  await page.locator('#pop .bng', { hasText: 'Vecchia' }).click();
  await page.locator('#pop .btn', { hasText: 'Bring back its drawing' }).click(); await popGone(page); await shown('Vecchia');
  ok(/\{BOARD Vecchia\}/.test(await text()) && await strokes('Vecchia') === 2 && await fig('Vecchia').locator('.bstrokes path').count() === 2, 'brought back, it is read from the file with its two strokes');

  // what is not a deleted board is not listed: an undone add, the old name of a rename, a board with nothing on it
  const gone = async () => { await plus(); const r = await ev(() => [...document.querySelectorAll('#pop .bng')].map(b => b.textContent).join()); await page.keyboard.press('Escape'); await popGone(page); return r; };
  const files = () => ev(() => [...PB.S.store.files.keys()].filter(k => /^boards\//.test(k)).sort().join(' '));
  const inFile = f => ev(async f => JSON.parse(await PB.S.store.files.get(f).text()), f);
  const openZip = async m => { const r = await ev(async m => { const fh = await (await navigator.storage.getDirectory()).getFileHandle('n2.promptbook.zip', { create: true }), w = await fh.createWritable();
    await w.write(await PB.buildZip(new Map(m.map(([k, v]) => [k, new Blob([typeof v === 'string' ? v : new Uint8Array(v)])])))); await w.close(); window.showOpenFilePicker = async () => [fh]; return PB.openZipFile(); }, m); await page.waitForSelector('.page.facing .bname'); return r; };
  const drawing = (name, o) => JSON.stringify(Object.assign({ name, h: 750, strokes: [] }, o));
  const PNG = [...Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64')];
  await openZip([['script.md', 'ANNA: Ciao.\n{BOARD Uno}\n'], ['config.json', '{}'], ['boards/uno.json', drawing('Uno', { strokes: st })], ['boards/vecchia.json', drawing('Vecchia', { h: 777, strokes: st })],
    ['boards/pianta.json', drawing('Pianta', { image: 'p.png' })], ['boards/p.png', PNG], ['boards/vuota.json', drawing('Vuota')]]);
  ok(await gone() === 'Pianta,Vecchia', 'a board with nothing on it is not listed, its name is free: ' + await gone());
  await plus(); await typeName('Nuova'); await page.keyboard.press('Enter'); await popGone(page); await shown('Nuova'); await ev(() => PB.saveNow());
  ok(/nuova\.json/.test(await files()), 'a new board is saved');
  await page.keyboard.press('Control+z'); await page.waitForTimeout(80); await ev(() => PB.saveNow());
  ok(await gone() === 'Pianta,Vecchia' && !/nuova\.json/.test(await files()) && await strokes('Nuova') === -1, 'its adding undone, it is not a deleted board, and its file leaves the show file: ' + await files());
  await page.keyboard.press('Control+y'); await shown('Nuova'); await ev(() => PB.saveNow());
  ok(/nuova\.json/.test(await files()), 'redo brings the board and its file back');
  await page.keyboard.press('Control+z'); await page.waitForTimeout(80);
  await fig('Uno').locator('.bname').click(); await typeName('Due'); await page.keyboard.press('Enter'); await popGone(page); await shown('Due'); await ev(() => PB.saveNow());
  ok(await gone() === 'Pianta,Vecchia' && /due\.json/.test(await files()) && !/uno\.json/.test(await files()) && (await inFile('boards/due.json')).strokes.length === 2, 'a renamed board is in the file of its new name only, and the old name is not listed: ' + await files());
  await page.keyboard.press('Control+z'); await shown('Uno'); await ev(() => PB.saveNow());
  ok(/uno\.json/.test(await files()) && !/due\.json/.test(await files()) && (await inFile('boards/uno.json')).strokes.length === 2, 'undo of the rename writes the drawing back under the old name');
  await plus(); await typeName('Vecchia'); await page.keyboard.press('Enter'); await popGone(page); await shown('Vecchia'); await ev(() => PB.saveNow());
  const over = (await inFile('boards/vecchia.json')).h;
  await page.keyboard.press('Control+z'); await page.waitForTimeout(80); await ev(() => PB.saveNow());
  ok(over === 750 && (await inFile('boards/vecchia.json')).h === 777, 'undone after a save, a new board gives the deleted drawing back to the file');
  await plus(); await page.locator('#pop .bng', { hasText: 'Pianta' }).click(); await page.locator('#pop .btn', { hasText: 'Bring back' }).click(); await popGone(page); await shown('Pianta');
  ok(await fig('Pianta').locator('svg image').count() === 1 && /p\.png/.test(await files()), 'a deleted board is brought back with its image, saves in between or not');

  // a name typed in the script by hand is the deleted board, not an empty one over it
  await openZip([['script.md', 'ANNA: Ciao.\n{BOARD Uno}\n'], ['config.json', '{}'], ['boards/vecchia.json', drawing('Vecchia', { strokes: st })]]);
  await ev(() => PB.commitText(PB.serialize() + '{BOARD Vecchia}\n')); await shown('Vecchia');
  ok(await strokes('Vecchia') === 2 && await fig('Vecchia').locator('.bstrokes path').count() === 2, 'the name of a deleted board typed in the script brings its drawing back');

  await done(); srv.close();
})();
