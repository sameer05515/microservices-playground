import React from "react";
import QuestionBank from "./components/question-bank/QuestionBank";
import Section from "./models/Section";
import questionBankData from "./data/questionBankData";

const questionBank = Section.fromData(questionBankData);

export default function App() {
  return <QuestionBank data={questionBank} />;
}
