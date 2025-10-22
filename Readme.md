(The file `d:\Downloads\pwclass\React-Beyond-Basics-Backend\Module-9 Node js\Assignment-9-Nodejs\Readme.md` exists, but is empty)
# Assignment-9 Node.js — Project Overview

This repository contains an assignment for Node.js basics (modules, file I/O, OS module, etc.). Below is a quick map of where the questions, answers, and example code are located, plus instructions to run the scripts.

## Files and purpose
- `Question.text` — Contains the assignment questions (Q1 through Q5).
- `Answer.text` — Contains written answers and explanatory text for the questions. Also includes example code snippets.
- `math.js` — A small custom module that exports a `sum(a, b)` function.
- `app.js` — Example script that demonstrates using `math.js` and includes an `fs.rename` call to rename `oldFile.txt` → `newFile.txt`.
- `readfile.js` — Demonstrates reading `Question.text` synchronously using `fs.readFileSync` and logging the result.
- `memoryInfo.js` — Uses the Node.js `os` module to print total and free memory (in GB).
- `package.json` — Project metadata; note: `main` currently points to `loading.js` which is not present in the repo.

## Question → Implementation mapping
- Q1 (Node.js architecture) — Answered in `Answer.text` (explanation).
- Q2 (module system + math module) — Implemented with `math.js` (module) and `app.js` (usage). Explanation in `Answer.text`.
- Q3 (read file synchronously) — Implemented in `readfile.js`.
- Q4 (rename file) — Example code in `app.js` uses `fs.rename` to rename `oldFile.txt` to `newFile.txt`.
- Q5 (OS module memory info) — Implemented in `memoryInfo.js` and explained in `Answer.text`.

## How to run the examples
Open a terminal in the project root and run the examples using Node.js. (This project uses CommonJS modules.)

Example commands (PowerShell / Windows):

```powershell
node readfile.js
node app.js
node memoryInfo.js
```

Notes:
- `app.js` will attempt to rename `oldFile.txt` to `newFile.txt`. If `oldFile.txt` doesn't exist, you'll get an error — create or place a test file named `oldFile.txt` first, or comment out the rename block.
- `readfile.js` reads `Question.text` synchronously and prints it to the console. Make sure `Question.text` is present (it is included in this repo).

## Small cleanup suggestions
- Update `package.json` `main` field or add a `loading.js` if needed. It's not required for these exercises.
- Add npm scripts for convenience (optional). For example, in `package.json`:

```json
"scripts": {
	"read": "node readfile.js",
	"run-app": "node app.js",
	"mem": "node memoryInfo.js"
}
```

- Add a brief project description at the top of this README (one or two sentences) if you want to share purpose or author information.

## Summary
This repo stores the assignment questions in `Question.text`, answers and explanations in `Answer.text`, and example implementations in `math.js`, `app.js`, `readfile.js`, and `memoryInfo.js`. Use the commands above to run the examples.

If you want, I can add the npm scripts to `package.json` and run the scripts to confirm they work on your system. Would you like me to add those changes and run them now?
