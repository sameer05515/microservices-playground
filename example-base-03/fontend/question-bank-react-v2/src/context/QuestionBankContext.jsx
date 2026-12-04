import { createContext, useCallback, useContext, useMemo, useState } from "react";

const QuestionBankContext = createContext(null);

export function QuestionBankProvider({ children, initialQuestionId = null }) {
  const [selectedQuestionId, setSelectedQuestionId] = useState(initialQuestionId);

  const selectQuestion = useCallback((questionId) => {
    setSelectedQuestionId(questionId);
  }, []);

  const value = useMemo(
    () => ({ selectedQuestionId, selectQuestion }),
    [selectedQuestionId, selectQuestion]
  );

  return (
    <QuestionBankContext.Provider value={value}>
      {children}
    </QuestionBankContext.Provider>
  );
}

export function useQuestionBank() {
  const context = useContext(QuestionBankContext);
  if (!context) {
    throw new Error("useQuestionBank must be used inside QuestionBankProvider");
  }
  return context;
}
