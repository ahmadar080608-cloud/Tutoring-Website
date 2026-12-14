# Tutoring Hub

A static tutoring website for GCSE and A-level **Maths, Chemistry, Biology and Physics**, covering every major exam board (AQA, Pearson Edexcel, OCR, WJEC Eduqas, Edexcel International GCSE and Cambridge).

It runs on GitHub Pages with no build step.

## What's in it
- **Subject pages** (`subject.html?s=maths&l=gcse`) list topics by unit, with a board picker, a filter, and a progress bar.
- **Topic pages** give key points, an analogy, a worked example, common mistakes, exam board notes and a check question, plus an interactive animation where there is one. They also have print and "mark as taught" buttons.
- **20 interactive animations**: quadratics, straight lines, Pythagoras, unit circle, circle theorems, tangents, area under curves, normal distribution, projectiles, waves, radioactive decay, I–V characteristics, pendulum/SHM, particle model, collision theory, atom builder, titration curves, diffusion/osmosis, enzymes and Punnett squares.
- **Session tools** (`tools.html`): a whiteboard, a lesson timer and a graph plotter.

Progress ticks and board choices are saved in the browser (localStorage).

## Adding or editing content
| What | Where |
|---|---|
| Topics and notes | `js/data/maths.js`, `chemistry.js`, `biology.js`, `physics.js` |
| Exam boards, spec codes, paper info | `js/data/boards.js` |
| Animations | `js/anims.js` (add an entry, then set `anim:"id"` on a topic) |
| Colours and layout | `css/style.css` |

A topic looks like this:
```js
T("id","Title","One-line summary",
  ["Key point 1","Key point 2"],
  "Analogy sentence",
  {ex:"Worked example", q:"Check question", a:"Answer", anim:"wave",
   only:["aqa"],                 // optional: only these boards cover it
   board:{edexcel:"Board note"}}) // optional: board-specific notes
```

## Publishing
Settings → Pages → Deploy from branch → `main` / root. The site appears at `https://<username>.github.io/Tutoring-Website/`.
