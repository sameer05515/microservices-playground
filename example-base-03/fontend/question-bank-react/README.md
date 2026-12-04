# Question Bank React

A small React + Vite + Material UI example for rendering the recursive `Section` / `Question` model.

## Requirements

- Node.js 18+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
```

## Data model

A `Section` contains:
- `name`
- `sections`: nested sections
- `questions`: questions directly under the section

A `Question` contains:
- `name`
- `answers`: array of answer strings
- `answerFiles`: array of file URLs/strings or objects such as `{ "name": "notes.pdf", "url": "/files/notes.pdf" }`

Edit `src/data/questionBankData.js` to replace the sample data.

## Notes

- Sections render recursively, so nesting depth is not fixed.
- Answers are hidden until the user selects **Show answer**.
- File links are clickable when a URL is provided. If only a filename is supplied, it is displayed as text.
