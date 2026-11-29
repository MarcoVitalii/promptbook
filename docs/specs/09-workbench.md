# Workbench — UI

**Covers:** what surrounds the pages: the Review panel, find and jump, Settings, view toggles, night mode, language, the start screen, the toolbar and the corner dock, keyboard shortcuts.
**Code:** `src/view.js` (`reviewData`, `renderDrawer`, `findNext`, `jumpTo`, `updOutline`), `src/io.js` (`openSettings`, `bindUI`, `KEYS`, `KEYMAP`, `openKeys`, `GUIDE`, `openGuide`, `drawGuide`, `showStart`, `init`), `src/view.js` (`pageStep`), `src/style.css` (colours, toolbar, `#dock`), `src/core.js` (`STR`, `t`).
**Checks:** `test/interact`, `test/misc`, `test/shortcuts`, `test/scale-folder`, `test/frontmatter`, `test/notes-todos`, `test/cue-ends`, `test/phases`, `test/unit/parse`.
**Columns and tags:** explained in `SPEC.md`, "How to read this specification".

---

## 1. Intent

Most of this capability was not asked for. It is there because each part was cheap and lowers the risk of a rehearsal: a tolerant parser needs somewhere to show what it could not read; a tool for a dark theatre needs a dark screen; an Italian company needs an Italian interface.

- **Change request, 2026-10-09:** "provide a more modern look to the page that is less taxing on the eyes, with cues more visible, top bar less crowded and potential shortcut support".
- **Change request, 2026-10-13:** "the current version doesn't provide much support for newcomers, add a heper to show an overlay of the functions of each button with the description and key binding". Answered in UI-13.
- **Change request, 2026-10-10:** "improve further the user experience. keep consisten the terms, now boards have remove and cues have delete. keep one and make a hotkey for it for when the cue is selected. When a board is added, allow to enter its name before creating it by opening the text box with the default name selected, so that if i type i overwrite it. Also implement movement for blocks with the same dynamics of cues". Four parts: one word for deleting (UI-12), a key for it (CUE-42, BRD-5), the name of a new board (BRD-28), moving blocks (TXT-28 to TXT-31). The client tried all four on a real show and reported "all working as expected" (2026-10-10). Which machine, pointer and keyboard were used is not recorded.

- **Change request, 2026-10-13:** "cleanup the setting page, with separate subsections for different concerns. Show timings settings separated by general details of the show and separate by deparments for cues and notes." Answered in UI-3. The same day, on seeing the sections one under the other: "can you just upgrade with actual sections on the left and just the items of that section expanded?"

- **Change request, 2026-11-15:** "the ux and ui currently feels messy […] redesign the experience to focus on the 3 main phases". The phases are in `11-show.md` (SHW-43 to SHW-48); what they do to the top bar and the keys is UI-14 and UI-9. R went from Review to Rehearse, and Review took V: a phase is pressed many times a day, Review a few times a week.

- **Change request, 2026-11-27:** "we recently shifted few things inside the ux experience and ui. let's cleanup a bit. Review the app structure hunting for duplicate ways of doing the same, obsolete options in settings and menues." Answered in UI-15: the Menu lost "Edit whole script…" (Write is the text, TXT-9), "Export backup" (a show file opens in every browser, STO-8), the guide and the shortcuts (the corner has them, UI-10, UI-13), and Settings lost its second way into the Templates view (BRD-25).

- **Code review, 2026-10-09:** every reason the tool gives for a show file it cannot open or save comes from the string table, in both languages; so do the headings of the exported cue lists; and a save that fails says why. Answered in UI-5, STO-3 and CUE-38.

One principle runs through it (C10): the tool reports, it does not refuse. Everything doubtful is listed in one place, Review, as a hint the stage manager can act on or ignore.

## 2. Requirements

| ID | Requirement | Basis | Checked by |
|---|---|---|---|
| UI-1 | The Review panel lists, each entry jumping to its place: to-do notes; lines not recognised; "&" with no speech above; speakers not in the character list; ink to check; unknown departments; ends with no cue to close; ink whose text was removed. These count in the badge on the Review button. It also lists, not counted: commented-out blocks; every character name with its number of speeches (a name that appears once is usually a typo or a misread line); listed characters that never speak. | original scope; C10 | interact, frontmatter, notes-todos, cue-ends, misc |
| UI-2 | Find (the search field, Ctrl+F, Enter for the next, Shift+Enter for the previous) searches the whole script without regard to case or accents, jumps to the block and flashes it. A menu jumps to any act or scene and shows its page. | as built | interact |
| UI-3 | Settings is in sections, one for each concern. Their names are listed on the left; the one picked is shown alone on the right, under its heading. Settings opens on the first. Save keeps what was changed in every section, shown or not. "The show": title, paper (A4 or Letter). "Show mode timings": the pace of blocks not timed, the standby and warning times, and the button that forgets the timed blocks. "Departments for cues and notes": one row for each department (code, name, colour, "To do", "Cast"). "Boards and templates": template strength, board grid. "This browser": language, which belongs to the browser and not to the show. | D7; change request 2026-10-13 | misc, boards, show |
| UI-4 | The toolbar toggles the facing page ("Boards"), the cues, the ink and, in Rehearse, the timing ("Timing", SHW-45). | as built; request 2026-11-16 | cuebox, phases |
| UI-5 | The interface is in English and Italian, picked from the browser language and switchable on the start screen and in Settings. Every user-facing text exists in both, the reasons the tool gives for a show file it cannot open or save included. | C9; code review | scale-folder, zipshow, unit/parse |
| UI-6 | Night mode gives a dark screen for a dark theatre. Print is always light. | as built | boards |
| UI-7 | The start screen shows the version of the tool and offers: reopen the last show, open a show file, continue the unsaved draft, try the sample scene, start from pasted text, import a backup. In a browser that cannot save show files it says so. | as built | scale-folder, misc |
| UI-8 | View settings (facing page, cues, ink, timing, night, finger, language, the phase: Write or Rehearse) are remembered in the browser, not in the show. | as built | phases |
| UI-9 | Keys act when no text field has the focus, no dialog is open and no cue box is open: B, C, I, N toggle boards, cues, ink and night; 1 to 4 pick a pen, E the eraser, F the finger; + and − zoom, 0 fits; Page Down and Page Up go one page, Home and End to the ends of the script; L and V open the cue list and Review; W, R and S pick the phase (SHW-43); / goes to Find, and Escape in Find leaves it, empties it and folds it back to the magnifier. Ctrl+S saves now. Ctrl+P opens the tool's own print choices, never the browser's print. | change request 2026-10-09 `[ASSUMED]` (which keys) | shortcuts |
| UI-10 | "?" (the key or the corner button) lists every shortcut, in the interface language. The tooltip of a button names its key. | change request 2026-10-09 | shortcuts |
| UI-11 | The toolbar is one row from 1280 px wide: controls sit in groups (phase, tools, undo, view toggles, panels); Find is a magnifier that widens when used. Night mode, zoom and help are not in the toolbar: they float in the bottom right corner of the desk. | change request 2026-10-09 | shortcuts |
| UI-14 | The top bar holds the phase switch, "Write", "Rehearse" and "Show" side by side (SHW-43), after the name and the state of the show. What else it holds depends on the phase. Write: "Syntax", the jump menu, Find, "Review", "Cue list", "Print". Rehearse: the pens, "Eraser", "Finger", undo and redo, the jump menu, Find, "Boards", "Cues", "Ink", "Timing", "Cue list", "Print". Show: no bar (SHW-3). Review is a panel of Write and closes on leaving it. | request 2026-11-15; request 2026-11-16 `[ASSUMED]` | phases, shortcuts |
| UI-12 | One word for taking something out of the show: "Delete" ("Elimina"), on cues, boards and templates. With the box of a cue or of a board open and no field holding the cursor, the Delete key presses that button; the shortcut list names it. | request 2026-10-10 | shortcuts, boards |
| UI-13 | A guide to the buttons, for a newcomer: "Guide" in the corner or the H key lays it over the window. Every control in sight gets a ring and a number; a card lists, by number, its name, what it does and its key, in the interface language. Pressing a number or a row lights the pair. Escape, H, "Close" or a press outside the card closes it; while it is open no key and no press reaches what is under it. In show mode H shows the guide of the show buttons. Since r1.12. | change request 2026-10-13; `[ASSUMED]` (numbers and a card, the H key, never opened unasked) | shortcuts |
| UI-15 | The Menu holds what has no button of its own: "Settings…", "Templates…", "History…", "Send to cast…", "Import backup…", "Save as show file…" (or "Download show file", STO-8), "Open show file…", "Close show". What has a button in the bar or in the corner, or is the work of a phase, is not repeated there: the whole text is Write (TXT-9), the guide and the shortcuts are in the corner (UI-10, UI-13). | request 2026-11-27 | shortcuts, templates |

## 3. Consequences

**Review is the safety net of the tolerant parser.** Because nothing is refused (TXT-6, CUE-5, CUE-10, TXT-16), a mistake never stops work, and it is also never blocked from reaching paper. The badge is the only signal; it is on the stage manager to open the panel before printing. Two hints are outside Review and its badge: a cue number used twice and a cue number out of order are marked in the cue list only (CUE-5).

**The browser's find is useless here.** Pages are drawn only when near the screen (PAG), so Ctrl+F is taken over by the tool.

**Two kinds of settings.** What is in `config.json` travels with the show and is part of every revision (title, paper, departments, templates, grid, lock). What is in the browser stays with the machine (language, night mode, toggles). Changing the paper changes every line break and can flag ink (INK-4).

**One list of departments, for cues and for notes.** A department that holds notes ("To do", "Cast") is a row of the same list as one that holds cues, with a tick. The list is not split in two: its order is one order, and it decides which department a letter key picks (INP).

**Changing a department code does not rewrite the script.** Cues already typed keep their code, show in grey and are listed under "Unknown departments" until the code is added back or the cues are edited.

**Strings are a table, not markup.** Every text is a key in `STR` with an English and an Italian value; a unit check requires both, requires every key to be named somewhere in `src/`, and refuses an error raised with a literal message. A reason that comes from the browser and not from the tool (a file the system will not let it read or write) is shown as the browser words it, in the language of the browser.

**The look.** Paper is not pure white and text not pure black, by day or by night; the desk is close to the paper; a lit toggle is a tint, not a black block. None of this touches the page geometry (PAG).

**One way in to each thing (UI-15).** A command reached from two places was a second thing to keep right: the box of "Edit whole script…" and the box of Write each held the text, and the one saved last was overwritten by the other; the Templates view opened from Write behind the box, where it could not be seen. The Menu is for what is used a few times in a show's life.

**Single-letter keys are a trade.** They are fast and need no modifier, but a letter typed with the focus outside a field does something. They are off while a cue box is open because there a letter picks a department (CUE-3). The keys were chosen, not asked for: `[ASSUMED]`.

**The guide describes what is in sight, not everything (UI-13).** A control that is hidden when the guide opens ("Back to the line" while the page follows the line, the panel of "Timing" while it is off) has no row; it gets one the next time the guide is opened with it showing. The numbers and a card were chosen over a label beside each button because the toolbar holds fifteen controls in one row and a description does not fit under any of them. The guide covers buttons only: what the pen and a tap do on the page (a cue, a note, a block to edit) is not in it. It never opens by itself, so a newcomer has to find "Guide" in the corner. In show mode there is no button for it, only H: the corner buttons are hidden there (SHW).

**Ctrl+P is taken over** for the same reason as Ctrl+F: only pages near the screen are drawn, so the browser's own print would give a few pages.

**Not built:** keyboard access to every control; a guide to the gestures on the page; a guide that opens by itself on first use; a guide on the start screen; any language besides English and Italian.

**Not verified, the guide (UI-13):** judged on screenshots at 1500 by 900 only. Whether the numbers stay clear of each other where the toolbar wraps (under 1280 px), and how the card reads under a finger, is not known. Not tried on the laptop.

**Not verified:** the colours, the tag labels and the corner dock were judged on screenshots only; whether the dock gets under a hand or a pen on the laptop is not known. Shortcuts were not tried on an Italian keyboard (/ and ? need Shift there). Night mode and the grid strength in it were judged on screenshots, not on the laptop's display in a dark room.
