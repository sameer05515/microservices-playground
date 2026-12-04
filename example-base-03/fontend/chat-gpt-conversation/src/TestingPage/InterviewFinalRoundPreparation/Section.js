class Question {
  constructor(
    name = "Name Missing!!",
    answers = [],
    answerFiles = []
  ) {
    this.name = name;

    this.answers = Array.isArray(answers) ? answers : [];

    this.answerFiles = Array.isArray(answerFiles)
      ? answerFiles
      : [];
  }

  static fromData({
    name = "Name Missing!!",
    answers = [],
    answerFiles = [],
  } = {}) {
    return new Question(name, answers, answerFiles);
  }
}





class Section {
  constructor(name = "Name Missing!!", sections = [], questions=[]) {
    this.name = name;    
    this.sections = Array.isArray(sections)
      ? sections.map((child) => (child instanceof Section ? child : Section.fromData(child)))
      : [];
    this.questions = Array.isArray(questions)
      ? questions.map((child) => (child instanceof Question ? child : Question.fromData(child)))
      : [];
  }

  static fromData({ name = "Name Missing!!", sections = [], questions=[] } = {}) {
    return new Section(name, sections, questions);
  }
}

export default Section;
export {Question};