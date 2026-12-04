export class Question {
  constructor(name = "Name Missing!!", answers = [], answerFiles = []) {
    this.name = name;
    this.answers = Array.isArray(answers) ? answers : [];
    this.answerFiles = Array.isArray(answerFiles) ? answerFiles : [];
  }

  static fromData(data = {}) {
    if (data instanceof Question) return data;
    if (!data || typeof data !== "object" || Array.isArray(data)) data = {};

    const {
      name = "Name Missing!!",
      answers = [],
      answerFiles = []
    } = data;

    return new Question(name, answers, answerFiles);
  }
}

export default class Section {
  constructor(name = "Name Missing!!", sections = [], questions = []) {
    this.name = name;
    this.sections = Array.isArray(sections)
      ? sections.map((child) => Section.fromData(child))
      : [];
    this.questions = Array.isArray(questions)
      ? questions.map((question) => Question.fromData(question))
      : [];
  }

  static fromData(data = {}) {
    if (data instanceof Section) return data;
    if (!data || typeof data !== "object" || Array.isArray(data)) data = {};

    const {
      name = "Name Missing!!",
      sections = [],
      questions = []
    } = data;

    return new Section(name, sections, questions);
  }
}
