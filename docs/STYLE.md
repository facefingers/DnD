# Fonts, headings and spacing (Dossier)

The rules the sheet's look follows. A new block takes these as they are; it does not invent its own spacing.

## Fonts

- Section and block headings: the narrow display face (`--f-disp`, Oswald), capitals. Never a wider face in a heading.
- Large figures: the "Heading U" digits, the same in every cell.
- Names of items and all running text: `--f-body`; names are bold and all of one size.
- Captions of paired cells (stats, spell figures): capitals, grey.

## Levels

1. Section ("Заметки и черты", "Магия"): heading row 64px between two solid lines; button at the right, title at the left, both centred.
2. Block inside a section ("Общая информация", "Владения и языки"): smaller and a little lighter than a section; heading row 48px with a solid line under it. A long title wraps beside its button; the button never drops under it.
3. Item inside a block ("Языки", a trait): bold name, its text 4px below, 10px above and under, a dashed rule after. Indent 15px from the block's edge.

Blocks with the same logic have the same shape: a list of "name: value" is drawn as items, not as a run of paragraphs.

## Spacing and controls

- Room above a button equals room under it; buttons in one row stand 8px apart (as in the inventory).
- Button words are centred in the button; pencils and crosses are 36px squares.
- Rules are of one thickness per kind: solid for headings, dashed between items.
- Cells side by side share their rows, so captions, figures and notes stay level at every width.
- Where something no longer fits, it wraps under and stays aligned; it does not shrink or overlap.

## Phone

- Once the header scrolls away, a thin bar under the tabs keeps hit points and AC.
- An attack shows its result first: to-hit and damage large, the breakdown small and grey below.
- No text under 12px; a heading that folds is at least 40px tall.
- The combat reference starts folded. Nothing is done by an unmarked gesture.

## Counters

Every "how many of how many" counter looks like the study progress of an item ("2 / 100, Прогресс изучения"):

- The figure on the left: 34px bold narrow digits; " / max" after it, 15px, regular and dimmed, with spaces around the slash.
- To its right, 14px apart, the name in bold 14px and, if there is something to add, a 13px line under it.
- Boxes or "−" and "+" stand at the right end; the buttons are squares, 8px apart: 44px in a window, 36px on the sheet, like pencils and crosses.
- A button never drops to a line of its own under a counter: the words beside the figure wrap instead.
- This holds for study progress, ability uses, Hit Dice, Exhaustion and any new counter.
- Study progress has no button on the sheet: it is set in the long-rest window and in the item's editing form (the pencil).
- The one exception is spell slots: a line for each level with small figures, so nine levels fit.

## Corners

Every corner is square: boxes, fields, buttons, cards, windows, bars, chips. No rounded corners anywhere, in either look; never write a border-radius other than 0.

## Words

- "Длительный отдых", never "длинный" or "долгий".

## Windows

- Windows that list things to switch on (Conditions, Exhaustion) share one design: square rows with a dotted rule; a chosen row has a red bar, a pale red ground, and a red name, icon and box.
- A red header button under the pointer has a white icon and figure.
