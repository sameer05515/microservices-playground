const questionBankData = {
  name: "Java Interview Preparation",
  sections: [
    {
      id: "core-java",
      name: "Core Java",
      sections: [
        {
          id: "collections",
          name: "Collections",
          sections: [],
          questions: [
            {
              id: "hashmap",
              name: "What is HashMap?",
              answers: [
                "HashMap stores data in key-value pairs.",
                "It allows one null key and multiple null values.",
                "It is not synchronized."
              ],
              answerFiles: []
            },
            {
              id: "concurrent-hashmap",
              name: "Difference between HashMap and ConcurrentHashMap?",
              answers: [
                "HashMap is not thread-safe.",
                "ConcurrentHashMap supports concurrent access and thread-safe operations."
              ],
              answerFiles: []
            }
          ]
        },
        {
          id: "oops",
          name: "OOP Concepts",
          sections: [],
          questions: [
            {
              id: "polymorphism",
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
          id: "jvm",
          name: "What is JVM?",
          answers: [
            "JVM executes Java bytecode and provides the runtime environment for Java applications."
          ],
          answerFiles: []
        }
      ]
    }
  ],
  questions: [
    {
      id: "jdk-jre-jvm",
      name: "What is the difference between JDK, JRE and JVM?",
      answers: [
        "JVM executes bytecode.",
        "JRE contains the JVM and runtime libraries.",
        "JDK contains the runtime components plus development tools such as the Java compiler."
      ],
      answerFiles: []
    }
  ]
};

export default questionBankData;
