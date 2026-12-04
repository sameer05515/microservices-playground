import { Grid, Stack, Typography } from "@mui/material";
import { QuestionBankProvider, useQuestionBank } from "../../context/QuestionBankContext";
import QuestionBankSidebar from "./QuestionBankSidebar";
import QuestionViewer from "./QuestionViewer";

function getAllQuestions(data) {
  const questions = [...data.questions];

  function visit(section) {
    questions.push(...section.questions);
    section.sections.forEach(visit);
  }

  data.sections.forEach(visit);
  return questions;
}

function QuestionBankLayout({ data, onEditQuestion }) {
  const { selectedQuestionId } = useQuestionBank();
  const allQuestions = getAllQuestions(data);
  const selectedQuestion = allQuestions.find((question) => question.id === selectedQuestionId) || null;

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h4" fontWeight={800}>{data.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          Browse the section tree and select a question to view its answer.
        </Typography>
      </Stack>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4} lg={3}>
          <QuestionBankSidebar data={data} />
        </Grid>
        <Grid item xs={12} md={8} lg={9}>
          <QuestionViewer question={selectedQuestion} onEditQuestion={onEditQuestion} />
        </Grid>
      </Grid>
    </Stack>
  );
}

export default function QuestionBank({ data, onEditQuestion }) {
  if (!data) return null;

  return (
    <QuestionBankProvider>
      <QuestionBankLayout data={data} onEditQuestion={onEditQuestion} />
    </QuestionBankProvider>
  );
}
