# Changelog

## r1.14 — not yet released

A tidier Menu: each thing has one way in.

### Fixed

- **A pasted script could be lost.** "Start from pasted text" opened a paste box on top of Write, and the Write box behind it stayed empty: the first thing typed there put the empty text back over the pasted one. "Edit whole script…" did the same to its changes in Write. Both boxes are gone: "Start from pasted text" now opens **Write** on an empty box, with **Syntax** beside it, and the whole text is edited in Write only.
- **In Write, a change made outside the box could be lost.** With the cursor out of the box (Esc), undo or a pasted image changed the script but not the box, and the next words typed put the old text back. The box now follows every change, and the board of a pasted image goes after the speech the cursor was in.
- **"Templates…" from Write showed nothing.** The Templates view opened behind the text. It now goes to Rehearse first.

### Board names

- **A name in use is said, not swapped.** In the name box of "+ Board" and of a rename, a name another board already has says **Taken: on page n** and greys the button. Before, "+ Board" silently gave the board "Board n" instead, and a rename did nothing.
- **Names like the one you type are listed**, with their page, as you type, without regard to capitals or accents: "sala" shows "Sala A · 3".
- **The names of deleted boards can be used again.** A deleted board's drawing is kept under its name, so the name used to stay blocked. The name box now lists them under **Deleted boards**. Pick one and either **Bring back its drawing**, or press **Add board** for a new board under that name (the old drawing is replaced when the show is saved; undo brings it back while the show is open). This works in a show file closed and opened again too. A rename onto a deleted name keeps the deleted drawing under the old name.
- A board you add and undo, and the old name of a board you rename, are not listed. A name left by a rename made in an earlier release may be, with the drawing as it was then.
- "Board n", the name offered by default, is never the name of a deleted board.

### Taken out

- **"Edit whole script…"** in the Menu. Press **Write** (W): it is the same text, in the same kind of box.
- **"Export backup"**, in the Menu and in the banner of a show kept in the browser. A show file now opens in every browser, and keeps the history a backup lost. Use **Save as show file…** (or **Download show file**). **Import backup…** stays, so a backup made by an earlier release still opens.
- **"Guide to the buttons"** and **"Keyboard shortcuts"** in the Menu. They are in the bottom right corner, **Guide** and **?**, and on H and ?.
- The **"Templates…"** button in Settings. It is in the Menu.

**How it was checked.** Every check in headless Chromium, and by hand in Brave with a pen. Not yet tried by hand: a finger, and Firefox, Safari, a tablet or a phone.

**Compatibility.** Nothing in the show file changes shape. A rename now takes the old name's file out of `boards/`; before, it left a copy. A backup file from any earlier release opens with "Import backup…" as before.

## r1.13 — 2026-11-27

The book now follows the work: writing the script, rehearsing it, calling the show. One switch at the top, next to the name of the show, says which of the three it is for: **Write**, **Rehearse** or **Show** (W, R, S). And a show file now opens in any browser, not only in Chrome and Edge.

### Three phases, one switch

- The book is always in one phase. A show opens in the one this browser was left in, Write or Rehearse, never Show; the first time, Write. The phase stays with the browser, not in the show file.
- **Write** is the whole script as text, in one box: no pages, no pen. What you type is in the show after a short pause, and on Esc, Ctrl+S or a change of phase.
  - **Syntax** (Y) shows the forms of the script beside the text.
  - As you type, a list offers what fits: a character's name at the start of a line, a department with its next number after `{`, the cues still open after `{/`. Enter takes it.
  - Find and the jump menu work in the box. Review lives here, now on V.
- **Rehearse** is the workbench: the pens, the cue pin, the boards, the grips. **Timing** (T), a toggle beside Boards, Cues and Ink, brings in the line and its panel on the right: the clock, Start, the two ways of timing, the map and the time of every block on the page. Without Timing the whole window is the book. No cue is called in Rehearse.
- **Show** is as before: read only, in focus, the line, the warnings, standbys and goes, the pace of the night. Nothing is learned. "Leave" takes you back to the phase you came from.
- "Time it" is gone. The line learns whenever it runs in Rehearse, and never in Show.

### A rehearsal in the book

- While the line runs in Rehearse, the book can still be written in: the pen draws, a tap on a word pins a cue or a note, a long press or "Edit text" opens the text of a speech, a cue tag is dragged. Before, timing a rehearsal meant a book that could not be touched.
- A double tap says "the show is here". It never opens the text of a speech.
- **A timed speech keeps its time when its words change**, longer or shorter as the speech became. Before, one corrected word sent it back to the pace of the show. This holds for a speech changed on its own; speeches rewritten together are inferred from their words again.
- A change to the text no longer moves the line: it stays in the speech it was in, however many words were added or cut above it.

### A show file in every browser

- In Firefox, Safari, or on a tablet or phone, "Open show file…" takes the file through the browser's own file box, and the show opens whole, history included.
- Such a browser cannot write into the file, so the Menu and a banner offer "Download show file". Until you press it the status says "Not downloaded", and your changes are kept in that browser only.
- Before, the button was greyed out there, and a show could only cross as a backup, without its history. In Chrome and Edge nothing changes.

### Fixed

- Escape closes the text of a speech from wherever the focus went, a button included.
- A backup exported from a show file that had been closed and opened again lost the images of its boards when imported. It keeps them.

**How it was checked.** In a simulated browser only: headless Chromium, with its file dialogs taken away to stand in for the other browsers. Not yet tried by hand: the pen and a finger in Rehearse while the line runs, the three phases on the rehearsal laptop, and Firefox, Safari, a tablet or a phone.

**Compatibility.** Nothing in the show file changes: shows written by r1.11 and r1.12 open unchanged, and they open a show saved by r1.13. Two keys moved: Review is V (R picks Rehearse), and a double tap no longer opens the text of a speech (in Rehearse a long press or "Edit text" does; in Write the whole script is the text).

## r1.12 — 2026-10-13

- **A guide to the buttons**, for whoever is new to the tool. "Guide" in the bottom right corner, the H key or the Menu puts a number on every button on screen and opens a card that says, number by number, what the button is called, what it does and which key does the same. Press a number or a row to see which button it is. Esc, H or a press outside closes it. In show mode H gives the guide of the show buttons. It covers the buttons only, not what the pen and a tap do on the page. Checked in a simulated browser only.
- **A guide to the tool**, in English and in Italian, on the site and in `docs/guide/`: a tutorial with the sample scene, how to take in a rewrite, mark a moment, reissue the changed pages, tell each actor what changed, keep a variant, send to the cast, time and call a show, and why it works as it does. Most of its steps were written from the specification and not walked through on a laptop.
- Settings is in sections, listed on the left with one shown at a time: the show (title, paper), the timings of show mode, the departments for cues and notes, boards and templates, and the language, which stays with the browser. Nothing was added or removed, and a show opens as before.
- **Timing a rehearsal** is done in one of two ways, chosen in the "Time it" box. *From time to time*: the line runs at the times known so far, and now and then a double tap says where the show really is, behind the line or ahead of it. *Line by line*: the line waits on the block being spoken until Next (Arrow down) says it is over, and the block gets exactly its time.
- While timing, every block shows its time at the right edge of the page: `~` when it is inferred from its words, `=` when it was set by hand. Press a time to type it (`12.5`, `1:05`); an empty box infers it again. The panel says how many blocks a mark timed, how long since the last mark, and why a mark timed nothing.
- The time between two marks is shared by the length of the blocks, except that a block set by hand keeps its time and blocks timed in a smaller stretch keep their proportions. Before, every block was stretched alike, a time set by hand included.
- While the line runs and "Time it" is on, Arrow down goes to the block after the last mark. Before, it went to the block after the one the clock had taken the line into, and a slow speech shared its time with the next.

**Compatibility.** Nothing in the show file changes: shows written by r1.11 open unchanged, and r1.11 opens a show saved by r1.12.

## r1.11 — 2026-10-13

The first release. What follows is the tool as it stands; the requirements behind each line are in `docs/specs/`.

Script
- The script is plain text as it is typed today: `NAME: text` for a speech, `(text)` for an action, `# Act` and `## Scene` for headings, `& NAME: text` for a line spoken together with the one above. A pasted Word text is read as it comes; a line that cannot be read is listed in Review and never dropped.
- Any block is edited in place. Every change is one undo step.
- Blocks can be moved: drag the grip in the left gutter and release where the line shows. Cues and ink go with the block.
- The script can start with a frontmatter block between two `---` lines (`title:`, `author:`, any `key: value`). Its values make a front page. `characters:` (or `personaggi:`) lists the characters, with aliases and descriptions, on a page of their own; Review lists speakers that are not in the list.
- Text between two `%%` lines is commented out: kept in the script, left off the page, the cue list and every print.

Cues
- Tap a word and pick a department to pin a cue. Cues live in the script text as `{LX 12 | margin text | description}` and show as a tag in the margin, with the cue word boxed in the colour of the department.
- A blank number on a new cue becomes the last of its department plus one. Nothing is ever renumbered.
- A cue can have an end (`{/SND 5}`), or be ended by another cue (`{SND 6 / SND 5}`). A rail in the margin shows what is running.
- A cue is moved by dragging its tag to a word, or to the space between two blocks.
- The cue list is made from the script: filter by department, print, CSV, one sheet or one CSV per department. It marks a number used twice and, with ↕, a number out of order.
- A department ticked "To do" holds notes for after the rehearsal: pinned like cues, listed in Review, never in the cue list.

Ink and boards
- The pen draws over the script. Ink belongs to its block of text and follows it through every edit; when the words of that block change, the ink is flagged for a look.
- Boards on the facing page: an image or a blank sheet, drawn on with the same pen, with a name and a light grid. Three or more on a page are set in two columns.
- Templates are stage backgrounds kept with the show's settings. A board is drawn on top of a template, which shows greyed beneath; change the template and every board built on it follows.

Pages and print
- The page is laid out as a prompt book: name, text, cue margin, and the facing page for the boards. Print gives the book or the script pages alone.
- Page numbers can be locked once a script is handed out: text added later goes to inserted pages (12A, 12B), changed pages are marked, and "Print changed pages" prints only those.

Show file and history
- A show is one `.zip` file with plain files inside (`script.md`, `config.json`, the ink, the boards). Every change is saved without a command. Needs Chrome or Edge; in another browser the show is kept in the browser and moved with a backup file.
- History (Menu → "History…"): "Save revision" keeps the whole show under a name; "Restore" brings a revision back; a variant is the show as it is given in one place. "Changes" compares two revisions, word by word, and can show only what reaches one character.
- The history is a git repository inside the show file. Unzip the show, run `git reset` once, and git reads it.
- A damaged show file is found when it is opened. A file cut short is refused and not touched. A part that cannot be read is set aside: a banner names it, nothing is saved until you choose, and "Go on without" keeps the damaged part in a folder `damaged/` inside the show file.
- A show says which release saved it. Opened with a release too old for it, it opens all the same with a warning that says which release it asks for.
- The tool never asks the internet for anything, whatever a show file or a backup holds.

For the cast
- A second file, `promptbook-cast.html`: the script for the actors, on a phone or a computer. "My part" marks the lines of the names an actor ticks; "Hide my lines" covers them for practice.
- A department marked "Cast" holds notes for the actors. Menu → "Send to cast…" saves one file to send to everybody, with the text and those notes beside it. Each actor sees the notes for the names they ticked, writes notes of their own, and finds them again in the next file.

Show mode
- "Show" in the top bar makes the book read only and clears the screen for show day: the pen draws nothing, a tap pins nothing. "Leave" takes two presses.
- A line runs down the script; Space starts and stops it, a double tap on a word puts it there. The line is a clock: it does not hear the stage.
- Every block has its own time, at first its words at 130 a minute. In rehearsal, with "Time it" on, each double tap says "the show is here" and the real time is kept for the blocks in between.
- Cues the line will reach within 30 seconds are in STANDBY, within 2 minutes in WARNING, each with the estimated time to it. The panel shows how long the show is and how far in.

Around it
- Review lists everything that looks wrong, as hints: the tool never refuses or corrects what was typed.
- Find, a menu of acts and scenes, night mode, zoom, keyboard shortcuts (press ? for the list).
- English and Italian.