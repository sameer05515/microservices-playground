import { ListItemButton, ListItemText, Typography } from "@mui/material";
import { useQuestionBank } from "../../context/QuestionBankContext";

export default function QuestionListItem({ question, index }) {
  const { selectedQuestionId, selectQuestion } = useQuestionBank();
  const selected = selectedQuestionId === question.id;

  return (
    <ListItemButton
      selected={selected}
      onClick={() => selectQuestion(question.id)}
      sx={{
        minHeight: 34,
        py: 0.5,
        px: 1.25,
        borderRadius: 1,
        "&.Mui-selected": {
          backgroundColor: "primary.50",
          color: "primary.dark",
          "&:hover": { backgroundColor: "primary.100" }
        }
      }}
    >
      <ListItemText
        primary={`${index + 1}. ${question.name}`}
        primaryTypographyProps={{
          variant: "body2",
          fontWeight: selected ? 700 : 400,
          noWrap: true
        }}
      />
    </ListItemButton>
  );
}
