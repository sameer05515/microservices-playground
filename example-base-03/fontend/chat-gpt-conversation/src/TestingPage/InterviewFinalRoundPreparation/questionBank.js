const questionBankData = {
  name: "Mastering java and Spring Boot: Top 50 Interview Questions",
  subSections: [
    {
      id: "core-java",
      name: "Section 1 – Core Java Fundamentals",
      questions: [
        {
          id: "jvm",
          name: "JDK vs JRE vs JVM",
          answers: [],
          answerFiles: ["05Dec2026.java--jdk-vs-jre-vs-jvm.md"]
        },
        {
          name:"How JVM works internally?",
          answers: [],
          answerFiles: ["05Dec2026.java--how-jvm-works-internally.md"]
        },
        {
          name:"Stack vs Heap Memory",
          answers: [],
          answerFiles: ["05Dec2026.java--stack-vs-heap-memory.md"]
        },
        {
          name:"String vs StringBuilder vs StringBuffer",
          answers: [],
          answerFiles: ["05Dec2026.java--string-vs-stringbuilder-vs-stringbuffer.md"]
        },
        {
          name:"Why is String immutable in Java?",
          answers: [],
          answerFiles: ["05Dec2026.java--why-is-string-immutable-in-java.md"]
        },
        {
          name:"equals() vs == operator",
          answers: [],
          answerFiles: ["05Dec2026.java--equals-vs--operator.md"]
        },
        {
          name:"equals() and hashCode() contract",
          answers: [],
          answerFiles: []
        },
        {
          name:"How to create an Immutable Class?"
        },
        {
          name:"Abstract Class vs Interface"
        },
        {
          name:"Method Overloading vs Overriding"
        }
      ]
    },
    {
      name:"Section 2 – Collections Framework",
      questions:[
        {
          name:"How HashMap works internally?"
        },
        {
          name:"HashMap vs ConcurrentHashMap"
        },
        {
          name:"HashMap vs Hashtable"
        },
        {
          name:"ArrayList vs LinkedList"
        },
        {
          name:"HashSet vs TreeSet"
        },
        {
          name:"Comparable vs Comparator"
        },
        {
          name:"Fail-Fast vs Fail-Safe Iterators"
        },
        {
          name:"Internal working of ConcurrentHashMap"
        }
      ]

    },
    {
      name:"Section 3 – Java 8+ and Functional Programming",
      questions:[
        {
          name:"What is a Functional Interface?"
        },
        {
          name:"Lambda Expressions"
        },
        {
          name:"Stream API – map vs flatMap"
        },
        {
          name:"Intermediate vs Terminal Operations"
        },
        {
          name:"Optional class"
        },
        {
          name:"Method References"
        },
        {
          name:"Parallel Streams"
        }
      ]
    },
    {
      name:"Section 4 – Multithreading and Concurrency",
      questions:[
        {
          name:"Thread vs Runnable vs Callable"
        },
        {
          name:"synchronized vs Lock"
        },
        {
          name:"volatile keyword"
        },
        {
          name:"ExecutorService and Thread Pools"
        },
        {
          name:"CompletableFuture"
        },
        {
          name:"Deadlock and its prevention"
        }
      ]
    },
    {
      name:"Section 5 – Spring Framework",
      questions:[
        {
          name:"What is IoC and Dependency Injection?"
        },
        {
          name:"@Component vs @Service vs @Repository"
        },
        {
          name:"Constructor Injection vs Field Injection"
        },
        {
          name:"Spring Bean Lifecycle"
        },
        {
          name:"Spring Bean Scopes"
        },
        {
          name:"How does @Transactional work internally?"
        },
        {
          name:"Spring AOP and Proxies"
        }
      ]
    },
    {
      name:"Section 6 – Spring Boot",
      questions:[
        {
          name:"Spring vs Spring Boot"
        },
        {
          name:"How does Auto Configuration work?"
        },
        {
          name:"@SpringBootApplication internals"
        },
        {
          name:"Global Exception Handling"
        },
        {
          name:"Spring Boot Actuator"
        }
      ]
    },
    {
      name:"Section 7 – Spring Security",
      questions:[
        {
          name:"Authentication vs Authorization"
        },
        {
          name:"How does JWT Authentication work?"
        },
        {
          name:"Spring Security Filter Chain"
        }
      ]
    },
    {
      name:"Section 8 – Microservices and Distributed Systems",
      questions:[
        {
          name:"API Gateway and Service Discovery"
        },
        {
          name:"Circuit Breaker Pattern"
        },
        {
          name:"Saga Pattern"
        },
        {
          name:"Retry, DLQ and Message Queues"
        }
      ]
    }
  ],
  
};

export default questionBankData;
