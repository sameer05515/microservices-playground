import React from "react";
import { Container } from "@mui/material";
import QuestionBank from "./components/question-bank/QuestionBank";
import Section from "./models/Section";
import questionBankData from "./data/questionBankData";

const questionBank = Section.fromData(questionBankData);

export default function App() {
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <QuestionBank data={questionBank} />
    </Container>
  );
}
