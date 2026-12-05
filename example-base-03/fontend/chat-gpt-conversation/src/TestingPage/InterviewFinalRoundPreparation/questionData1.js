import questionBankData from "./questionBank";
import { calculateNextPrev } from "../../common/utils/utility-methods";
import Section from "./Section";

function getAllQuestions(data) {
  const questions = [...data.questions];

  function visit(section) {
    questions.push(...section.questions);
    section.subSections.forEach(visit);
  }

  data.subSections.forEach(visit);
  return questions;
}

const sectionData = Section.fromData({
  name: "Master section",
  subSections: [Section.fromData(questionBankData)],
});

const questionData = getAllQuestions(sectionData);

const sections = [sectionData];

// console.log(questionData, sectionData);

const questionDataLength = questionData.length;
const getQuestionDetailsById = (quesId) => {
  // console.log("quesId: ", quesId);
  const selectedIndex = questionData.findIndex(({ id }) => id === quesId);
  const data = questionData[selectedIndex] || null;
  const nextPrev = calculateNextPrev(questionDataLength, selectedIndex);

  return {
    data: { ...data, answers: data?.answers || [], answerFiles: data?.answerFiles || [] },
    selectedIndex,
    nextId: questionData[nextPrev.next]?.id || null,
    prevId: questionData[nextPrev.prev]?.id || null,
  };
};

export { getQuestionDetailsById, sections };
