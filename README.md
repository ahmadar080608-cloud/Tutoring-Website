# Tutoring Hub

A static tutoring website for GCSE and A-level **Maths, Chemistry, Biology and Physics**, covering every major exam board (AQA, Pearson Edexcel, OCR, WJEC Eduqas, Edexcel International GCSE and Cambridge). It runs on GitHub Pages with no build step.

Live site: https://ahmadar080608-cloud.github.io/Tutoring-Website/

## Features
- **Board-first set-up**: pick the level and each subject's exam board on the home page. Topics the board doesn't cover are hidden, and its spec code, papers and practical naming are shown.
- **197 topics**, each with tabs for Learn (key points, analogy, worked example, board notes), Animations, Practise, Flashcards and Lesson notes.
- **75 interactive animations**, with at least one for every GCSE and A-level maths topic (e.g. all eight circle theorems, transformations, slope fields, hypothesis tests).
- **Questions**: maths questions are generated fresh every time, with worked mark schemes. Science has a question bank and calculation generators. Every question is labelled Easy, Medium or Hard.
- **Exams**: topic questions, 10-question mini tests, and a full-exam builder (tier, marks, difficulty, timer, printable paper and mark scheme). Results show strengths and weaknesses by topic.
- **Flashcards**: built-in fill-the-gap and Q&A cards for every topic, your own decks (add, paste, import, export), flip / type-the-answer / fill-the-gap modes, and spaced repetition.
- **Students**: separate progress, confidence ratings (🔴🟠🟢), lesson notes, flashcard schedule and exam history for each student, plus a dashboard and export/import.
- **GCSE vs A-level** page with bridges from each GCSE topic to its A-level version.
- **Session tools**: whiteboard, timer and graph plotter.

All data is stored in the browser's localStorage. Use Students → Export to back it up.

## Editing
| What | Where |
|---|---|
| Topics and notes | `js/data/maths.js`, `chemistry.js`, `biology.js`, `physics.js` |
| Exam boards | `js/data/boards.js` |
| Animations | `js/anims.js` (science + shared helpers), `js/anims-maths1-3.js` |
| Maths question generators | `js/q-maths.js` |
| Science questions | `js/q-science.js` |
| Pages | `js/app.js` (home/subject/topic), `flashcards.js`, `exams.js`, `students.js`, `compare.js`, `tools.js` |
| Styling | `css/style.css` |
