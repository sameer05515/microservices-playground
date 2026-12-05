let generatedId = 0;

function createId(prefix) {
  generatedId += 1;
  return `${prefix}-${generatedId}`;
}

export class Question {
  constructor(name = "Name Missing!!", answers = [], answerFiles = [], id = createId("question")) {
    this.id = id;
    this.name = name;
    this.answers = Array.isArray(answers) ? answers : [];
    this.answerFiles = Array.isArray(answerFiles) ? answerFiles : [];
  }

  static fromData(data = {}) {
    if (data instanceof Question) return data;
    if (!data || typeof data !== "object" || Array.isArray(data)) data = {};

    return new Question(
      data.name ?? "Name Missing!!",
      data.answers ?? [],
      data.answerFiles ?? [],
      data.id ?? createId("question")
    );
  }
}

export default class Section {
  constructor(name = "Name Missing!!", subSections = [], questions = [], id = createId("section")) {
    this.id = id;
    this.name = name;
    this.subSections = Array.isArray(subSections)
      ? subSections.map((item) => Section.fromData(item))
      : [];
    this.questions = Array.isArray(questions)
      ? questions.map((item) => Question.fromData(item))
      : [];
  }

  static fromData(data = {}) {
    if (data instanceof Section) return data;
    if (!data || typeof data !== "object" || Array.isArray(data)) data = {};

    return new Section(
      data.name ?? "Name Missing!!",
      data.subSections ?? [],
      data.questions ?? [],
      data.id ?? createId("section")
    );
  }
}
