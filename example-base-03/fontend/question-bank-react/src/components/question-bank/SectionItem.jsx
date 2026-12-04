import React from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Chip,
  Stack,
  Typography
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import QuestionItem from "./QuestionItem";

export default function SectionItem({ section, level = 0 }) {
  return (
    <Accordion
      defaultExpanded={level === 0}
      disableGutters
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "10px !important",
        mb: 1.5,
        ml: level > 0 ? { xs: 0, sm: 2 } : 0,
        "&:before": { display: "none" }
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" useFlexGap>
          <Typography fontWeight={700}>{section.name}</Typography>
          <Chip size="small" label={`${section.questions.length} questions`} variant="outlined" />
          {section.sections.length > 0 && (
            <Chip size="small" label={`${section.sections.length} subsections`} variant="outlined" />
          )}
        </Stack>
      </AccordionSummary>

      <AccordionDetails>
        {section.sections.map((child, index) => (
          <SectionItem
            key={`${child.name}-${level}-${index}`}
            section={child}
            level={level + 1}
          />
        ))}

        {section.questions.map((question, index) => (
          <QuestionItem
            key={`${question.name}-${index}`}
            question={question}
            index={index}
          />
        ))}

        {section.sections.length === 0 && section.questions.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            This section is empty.
          </Typography>
        )}
      </AccordionDetails>
    </Accordion>
  );
}
