# Boards and templates — BRD

**Covers:** blocking boards on the facing page, their arrangement, names and grid; board templates.
**Code:** `src/view.js` (facing page and boards, templates), `src/core.js` (`facingLayout`, `normCfg`), `src/io.js` (`boardFileOf`, `loadStore`: which file holds which board).
**Checks:** `test/boards`, `test/board-names`, `test/unit/boards`, `test/templates`, `test/interact`, `test/zipshow`.
**Columns and tags:** explained in `SPEC.md`, "How to read this specification". In the client's requests "block" means a blocking board.

---

## 1. Intent

The stage manager draws blocking on a stage plan, until now in Excalidraw. Excalidraw is a third-party library and cannot be inside the tool (C1, K5). The intent is a built-in drawing surface that is enough for blocking, placed beside the script lines it belongs to.

The client accepted a pen-only board (no shapes, arrows, text objects or movable props) on one condition: reusable stage backgrounds (D16).

Requests, as received:

- **Templates:** "templated backgrounds for blocks (like grayed out in the active block)"; from Q18: "a template setup to quickly draw on top of stage draws + props"; from Q22: "keep templates as special blocks marked as template. this allows to have a template depending on another template. No movable prop objects."; from Q26: "live in configurations so they don't appear in the final script".
- **After the first rehearsals, 2026-10-08:**
  1. "Adding blocks on a single page makes just a column with plenty of white space. Might be better to use fully the page by providing flexibility in their arrangements, for example limit to 8 per page in 2 columns. Would fill first a column, then moving on Z pattern with 2 columns. So 2 are 1 column, 3 are 1 - 2 / 3 - blank, 4 are 1 - 2 / 3 - 4, 5 are 1 - 2 / 3 - 4 / 5 - blank etc."
  2. "Add names to the blocks that don't disappear into the options when we have many on the page, like leaving menu on top and name at the bottom."
  3. "Having a light gray fine grid helps a lot when doing blockings."
- **Change request, 2026-10-10:** "When a board is added, allow to enter its name before creating it by opening the text box with the default name selected, so that if i type i overwrite it." And, on words: "now boards have remove and cues have delete. keep one".
- **Change request, 2026-11-28:** "another detail quite frustrating is that there's no look at all the boards, when you type a name that already exists it's not stored. let's make this more user friendly showing that names are already taken and can be recycled for deleted tables". Asked which: the box lists the deleted names and offers both, the drawing brought back or a new board; the names in use are listed only when they match what is typed. Answered in BRD-28, BRD-30 to BRD-32.
- **Code review, 2026-10-09:** every board name keeps a drawing of its own, also when two names differ only in case, accents, spacing or punctuation, or have no Latin letter or digit; and renaming a board is one undo step that covers the name and the drawing together.

**Reading applied** `[ASSUMED]`: a template is a board that other boards are drawn on top of; underneath, it shows greyed out.

## 2. Requirements

### 2.1 Boards

| ID | Requirement | Basis | Checked by |
|---|---|---|---|
| BRD-1 | A board is an image (stage photo, ground plan, or blank) with an ink layer. It is drawn on with the same pen and eraser as the script. | D16 `[LOCKED]` | interact |
| BRD-2 | A standalone `{BOARD name}` token in the script marks where a board applies. It is shown on the facing page of the script page its token falls on. | original scope | interact, scale-folder |
| BRD-3 | Ways to add one: "+ Board" on the facing page, "Board here" in the tap popover, or pasting an image from the clipboard. | original scope | interact, parse-undo |
| BRD-4 | Images over 1.5 MB are reduced to 2000 px on the long side and stored as JPEG. As built, so are images longer than 2600 px and images that are not JPEG, PNG or WebP. | as built | — |
| BRD-5 | Deleting a board ("Delete", the word used for cues and templates) takes its token out of the script; its drawing is kept under its name (BRD-32). With the box of a board open and the cursor outside the name, the Delete key does the same. Its file stays in `boards/`. | as built | boards, board-names |
| BRD-6 | Boards have the pen only: no shapes, arrows, text objects, selection or movable props. | D16 `[LOCKED]` | — |

### 2.2 Arrangement, name, grid

| ID | Requirement | Basis | Checked by |
|---|---|---|---|
| BRD-7 | One or two boards on a facing page are stacked in one column. Three or more are set in two columns, filled row by row (1 2 / 3 4 / 5 –), in the order of their tokens. All boards of a page get one width; a row is as tall as its taller board; nothing leaves the page body and "+ Board" stays below the boards. Print uses the same arrangement. | request 2026-10-08 #1 `[LOCKED]` | boards, unit/boards |
| BRD-8 | At most 8 boards per page through the interface: "+ Board", "Board here" and image paste refuse a ninth with a message. A page whose text holds more `{BOARD}` tokens still shows them all, in two columns with more rows. | `[ASSUMED]` | boards, unit/boards |
| BRD-9 | A board figure is, top to bottom: a button row (26 px), the drawing, the name (20 px). The name is centred, always shown and printed, cut with an ellipsis when wider than the drawing; its tooltip gives the full name. A tap on the name opens the rename popover. The pen does not draw on the name. The Templates view uses the same figure. | request 2026-10-08 #2 `[LOCKED]` | boards |
| BRD-10 | A facing-page figure narrower than 420 px shows one "⋯" button instead of its buttons; it opens a popover headed by the board's name with the same actions. Template sheets always show all their buttons. In print the button row is hidden but keeps its height, so paper and screen have the same layout. | `[ASSUMED]` | boards |
| BRD-11 | Every board and template shows a light grey grid, drawn over the board's image and the greyed template chain and under the ink; one grid per figure, not one per layer. Every fourth line is a little stronger. Lines are hairlines at any size and zoom. | request 2026-10-08 #3 `[LOCKED]` | boards |
| BRD-12 | The grid step is a show setting (Settings → "Board grid"): Off, Fine (25 board units, 1/40 of the width; the default) or Coarse (50 units). It is not a toolbar button and not a setting per board. | `[ASSUMED]` | boards, unit/boards |
| BRD-13 | The grid is display only: not stored in any board file, ignored by the pen, the eraser and "Clear ink", and the ink does not snap to it. It prints when it is on, on boards. It has its own strength for day, night and print, always lighter than a faded template. | `[ASSUMED]` | boards |

### 2.3 Templates

| ID | Requirement | Basis | Checked by |
|---|---|---|---|
| BRD-14 | A template is a board kept in the show's configuration. It has an image or not, it has ink, it is drawn on with the same pen. It has no `{BOARD}` line in `script.md`. | D18 `[LOCKED]` | templates |
| BRD-15 | A board may name one template as its base. A template may have a base too, so templates chain: bare stage, stage with Act 1 furniture, a scene's blocking. | D18 `[LOCKED]` | templates |
| BRD-16 | The base is a live link, not a copy. Change a template and every board built on it, at any depth, shows the change. | D18 `[LOCKED]`, follows from "depending on" (Q23) | templates |
| BRD-17 | The whole chain under a board is drawn first, desaturated and faded to one strength (Settings: 25, 40, 55 or 70%; default 40%). The board's own image and ink sit on top at full strength. It prints grey. | `[ASSUMED]` | templates |
| BRD-18 | On a board, everything that comes from its chain is locked. Pen and eraser act only on that board's own ink. To change a prop, open the template it was drawn in. | `[ASSUMED]` | templates |
| BRD-19 | Props are drawn with the pen into a template. A different arrangement is another template, usually based on the first. No objects to select, move or rotate. | D16, K9 `[LOCKED]` | — |
| BRD-20 | A board with a base takes the proportions of the root of its chain, so coordinates line up through the chain. | `[ASSUMED]` | templates |
| BRD-21 | Making a template: in the Templates view, new blank, new from an image, or new based on another template. From the script: "To templates" on any board copies its image and ink into a new template and leaves the board as it is. | `[ASSUMED]` | templates |
| BRD-22 | Using one: with no templates, or with a default template, adding a board asks only its name (BRD-28). With templates and no default, a short list asks what to draw on: templates, last used first, then "Blank"; the name is asked after the choice. A board's base can be changed later ("Base…") without losing its ink. | `[ASSUMED]` | templates |
| BRD-23 | A board cannot be based on itself, directly or through the chain. The picker does not offer choices that would close a loop. | `[ASSUMED]` | templates |
| BRD-24 | Renaming a template updates everything based on it. A template that something is based on cannot be deleted; the tool names what depends on it. Deleting an unused template can be undone. Two templates cannot have names that would be saved under the same file name. | `[ASSUMED]` | templates |
| BRD-25 | Templates live in the configuration and are edited in a Templates view (Menu → "Templates…"; from Write it goes to Rehearse first, where the pages are), which replaces the script on screen: each template on a sheet of its own, with its chain greyed beneath, the usual pen, eraser and undo, "+ Template" and "Back to script" on a bar that stays in view. Templates never appear on a facing page, in the cue list, or in any print. | Q26 `[LOCKED]`; the view itself `[ASSUMED]` | templates |
| BRD-26 | Each template sheet has: Rename, Base, Image…, Default (star), New based on this, Clear ink, Delete. | as built | templates, boards |
| BRD-27 | A default background held in `config.json` as `defaultBoard` keeps working until a default template is chosen, which then takes its place. Nothing is converted, and the tool has no control that sets one: a default is a template. | `[ASSUMED]` | templates |
| BRD-28 | "+ Board" and "Board here" open a box with the name of the new board: the next free "Board n" is written and selected, so typing replaces it. Enter, "Add board" or a tap elsewhere adds the board; Escape or "Cancel" adds nothing. An empty name gives the next free one, never the name of a deleted board. A name in use is not taken: the box says so (BRD-31), "Add board" is greyed, Enter does nothing until the name is changed, and a tap elsewhere adds nothing. Adding is one undo step. A pasted image still makes its board at once. | request 2026-10-10; request 2026-11-28 | boards, board-names, templates |

### 2.4 Names and drawings

| ID | Requirement | Basis | Checked by |
|---|---|---|---|
| BRD-29 | Every board name has a drawing of its own. Two names are two boards as soon as they differ in anything, case, an accent, a space or punctuation included, and whatever the alphabet. Each keeps its drawing in the show file, the draft, the backup and the history, also when the names were typed by hand in `script.md`. | code review | zipshow |
| BRD-30 | Renaming a board (a tap on its name, or on its tag in the script) changes its token and takes the drawing to the new name, as one undo step: undo gives back the old name with the drawing, redo the new one. An empty name changes nothing. A name in use is refused as in BRD-28: the box says so and "Done" is greyed. The name of a deleted board is free (BRD-32): this board takes it, and the deleted drawing changes places with it, kept under the old name, so neither is lost. | code review; the rename itself as built; request 2026-11-28 | boards, board-names |
| BRD-31 | While a name is typed in the box of BRD-28 or BRD-30, the names in use that hold what is typed, without regard to case or accents, are listed under it with their page, at most six; nothing is listed while the box is empty or holds the name the box opened with. The name typed exactly, letter for letter (BRD-29), is "Taken: on page n". A name in the list is not a button: two boards cannot share a name from the box. | request 2026-11-28 `[ASSUMED]` (six, contains) | board-names |
| BRD-32 | A deleted board (BRD-5) that has ink, an image or a base keeps its drawing under its name until the name is used again: in the session, and in the show file after it is closed and opened again. One with nothing on it is not listed, and its name is simply free. A board whose adding was undone, and the old name of a renamed board, are not deleted boards and are not listed. The box of BRD-28 lists the deleted names under "Deleted boards", at most eight, the matching ones while a name is typed; a tap on one writes it in the box. With the name of a deleted board in the box, a line says so and offers "Bring back its drawing": the token goes in at the new place and the board is the deleted one, ink, image and base included. Enter, "Add board" or a tap elsewhere make a new board under that name, and the deleted drawing is replaced when the show is saved; the line says that too. Either is one undo step, and undoing a new board gives the deleted drawing back its name. | request 2026-11-28 `[ASSUMED]` (where the drawing is kept, the default) | board-names |

## 3. Consequences

**Adding a board is two actions, tap and Enter.** The cost of asking the name first is one key for whoever keeps "Board n". A tap outside the box adds the board, as closing a cue box keeps the cue; only Escape and "Cancel" give up. `{`, `}` and `|` in a name are written as `/`. The client tried this on a real show and reported "all working as expected" (2026-10-10). Which machine, pointer and keyboard were used is not recorded.

**Less than Excalidraw, on purpose (K5).** Pen, eraser, colours, images. No shapes, arrows, text objects or selection. Accepted for now (Q18), with templates as the condition (D16).

**Props cannot be moved (K9).** A different arrangement of furniture is another template. An object layer with selection and dragging was ruled out (Q22).

**"Marked as template" and "live in configurations" pull apart (K10).** A board exists by having a line in the script; a template must have none. So the mark is where it is kept: same file shape, same pen, but listed in `config.json`, edited in its own view, left out of script and print. A script board cannot be marked in place; it is copied to the templates.

**"In configurations" was read as "part of the show's settings"**, not as strokes written inside `config.json`, which would make that file too large to edit by hand. Each drawing is a file `templates/<name>.json`. The client has not vetoed this reading. A name the settings list whose file is not in the show is said when the show opens and in the Templates view, and is kept (STO-27 in `07-storage.md`).

**A live link cuts both ways.** A change to a template shows on every board built on it, including boards finished weeks ago. To keep them, make a new template based on the old one instead of editing it.

**Shape follows the root.** If the root template later gets an image with other proportions, ink already drawn on boards built on it keeps its coordinates and may no longer sit where it did.

**An image on a board that has a base hides the base.** It is drawn over it. Remove the base or the image, whichever is not wanted.

**Files are named after the board.** A drawing is saved as `boards/<name>.json` with the name in lower case, accents and punctuation dropped, spaces as hyphens. Several names can come out the same that way ("Sala A" and "sala-a"; every name with no Latin letter or digit comes out as `board`). Two templates may not have such names (BRD-24). Two boards may (BRD-29): board names are in the script, where anyone can type them, so they cannot be refused. The exact name is written inside the file, a board is found by it, and a board never writes into a file that holds another name: it gets the next numbered one (`boards/sala-a-2.json`). The rule is in `07-storage.md` §2.3. Files of deleted boards, and of deleted or renamed templates, are left behind; unused images are dropped from a show file on save (STO-9).

**Names are compared exactly, letter for letter (BRD-29).** "Sala A" and "Sala a" are two boards; "+ Board" and the rename refuse only a name that a board already has. The list of BRD-31 is the warning: it matches without regard to case or accents, so "Sala a" typed shows "Sala A" in use, and the choice stays the user's. The same accented letter typed as one character and as letter plus accent also counts as two names. A stricter rule (refusing names that only look alike, as for templates) was not taken: it could not cover a script typed by hand, and in an alphabet other than Latin it would refuse every name after the first.

**A rename moves the drawing, it does not copy it (BRD-30).** The undo step of the rename carries the board along with the token. If a board is already kept under the name the drawing goes back to (a token with the old name was typed in the meantime), the two change places, so neither is lost. When two `{BOARD}` tokens have one name they show one board; renaming one of them takes the drawing with it and leaves the other with an empty board. The file under the old name leaves the show file at the next save, so the old name is not taken for a deleted board; undoing the rename writes it again.

**A deleted board is a name with a drawing and no token (BRD-32).** It is not a list of its own: in the session it is a drawing kept in memory for undo, in a show file the drawing left in `boards/` (§2.3 of `07-storage.md`), in the draft and a backup a board the script does not name. That is why the names come back after a reopening and need no new field in the show. A board whose token was typed out by hand in Write is deleted the same way. A drawing left in a show file is kept aside when the file is opened (`S.store.left`) and becomes a board when its name is used, from the box or typed in the script, so that undoing a new board can give it back.

**The draft has only what became a board.** In a browser that cannot write into the file (STO-28) a drawing left in the show file, not brought back in this session, is in the downloaded file but not in the draft.

**An undone add leaves nothing.** Undoing "+ Board" takes the board out with its token, and its file at the next save; redo brings both back. A base or an image put on it since (neither is an undo step) goes and comes back with it.

**Copies left by a rename in an earlier release are listed.** Earlier releases left the old file behind, with the drawing as it was at the rename, and nothing in it tells it from a deleted board. Such a name is under "Deleted boards" until it is used.

**Why a new board is the default for a deleted name.** A name typed in the box is a new board everywhere else; bringing back a drawing nobody asked for would surprise more than a blank one. The deleted drawing is replaced in the file at the next save; undo brings it back while the show stays open, also after a save, and later it is in the history if a revision was kept. "Board n" never picks a deleted name, so the default name never replaces a drawing.

**A rename onto a deleted name swaps (BRD-30).** The drawing being renamed goes to the new name, and the deleted drawing goes to the old one, still deleted, so it is listed under "Deleted boards" with the old name. This is the rule a rename already had for a name kept in memory, now reached from the box.

**Tried by hand, the name box (BRD-28, BRD-30 to BRD-32):** by the client on 2026-11-29, in Brave with a pen: "all seems good". Which of the cases were tried is not recorded. Not tried: a finger, Firefox, Safari.

**In two columns every board shows "⋯".** Every figure is under 420 px wide there (about 360 px on A4); two boards with tall images can fall under 420 px too.

**A board added after the last block of a page can land on the next page.** That edge is accepted.

**Not built:** movable or rotatable prop objects; more than one base per board; per-layer fade strengths; basing a board on another script board; printing a template sheet; dragging the board figure itself on the facing page; snap to grid; a grid step per board.

**Not verified:** the grid strengths were set on screenshots by the build, lower than first planned; how they look on the real screen and on paper is not known, and hairlines may print faint on a laser printer. The two-column arrangement was never printed. Five `[ASSUMED]` decisions (BRD-8, BRD-10, BRD-12, and CUE-26, CUE-30) were shown to the client, who did not object and did not confirm. BRD-29 and BRD-30 were checked in a simulated browser, with a show file in the browser's private file system and names in Latin and Cyrillic letters; the show file in which two names share one drawing file is built by the check.
