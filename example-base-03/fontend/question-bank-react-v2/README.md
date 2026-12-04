# Question Bank Explorer

React + Vite + Material UI application using a recursive `Section` / `Question` model.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Design

- Left panel: recursive section tree and question navigation.
- Right panel: selected question and its answer.
- React Context: selected question ID and selection action.
- Model classes: normalize plain JSON data into `Section` and `Question` instances.
- Stable IDs: provide `id` in API data where possible. Generated IDs are fallback values.

## Data shape

```js
{
  name: "Java",
  sections: [
    {
      id: "core-java",
      name: "Core Java",
      sections: [],
      questions: [
        {
          id: "hashmap",
          name: "What is HashMap?",
          answers: ["Answer text"],
          answerFiles: []
        }
      ]
    }
  ],
  questions: []
}
```

`answerFiles` supports strings or objects with `name` and `url` (also accepts `filename`, `downloadUrl`, or `href`).

## Extension points

Pass an `onEditQuestion(question)` callback to `QuestionBank` to connect an edit dialog. Section and question create/edit operations should be handled by the parent or a dedicated data-management hook, not by the recursive display components.
