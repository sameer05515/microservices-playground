const questionBankData = {
  name: "Java Interview Questions",
  sections: [
    {
      name: "Core Java",
      sections: [
        {
          name: "Collections",
          sections: [],
          questions: [
            {
              name: "What is HashMap?",
              answers: [
                "HashMap stores data as key-value pairs.",
                "It allows one null key and multiple null values.",
                "It is not synchronized."
              ],
              answerFiles: []
            },
            {
              name: "Difference between HashMap and ConcurrentHashMap?",
              answers: [
                "HashMap is not thread-safe.",
                "ConcurrentHashMap supports concurrent access and provides thread-safe operations."
              ],
              answerFiles: []
            }
          ]
        },
        {
          name: "OOP Concepts",
          sections: [],
          questions: [
            {
              name: "What is polymorphism?",
              answers: [
                "Polymorphism means one interface or reference can represent different underlying forms.",
                "In Java, it is commonly achieved through method overloading and overriding."
              ],
              answerFiles: []
            }
          ]
        }
      ],
      questions: [
        {
          name: "What is JVM?",
          answers: ["JVM executes Java bytecode and provides the runtime environment for Java applications."],
          answerFiles: []
        }
      ]
    }
  ],
  questions: [
    {
      name: "What is the difference between JDK, JRE and JVM?",
      answers: [
        "JVM executes bytecode.",
        "JRE contains the JVM and runtime libraries.",
        "JDK contains the JRE components plus development tools such as the Java compiler."
      ],
      answerFiles: []
    }
  ]
};

export default questionBankData;
