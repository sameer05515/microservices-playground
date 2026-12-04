import React from "react";
import { Box, Paper, Stack, Typography } from "@mui/material";
import SectionItem from "./SectionItem";
import QuestionItem from "./QuestionItem";

export default function QuestionBank({ data }) {
  if (!data) return null;

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", p: { xs: 2, sm: 3 } }}>
      <Paper elevation={0} sx={{ p: { xs: 2, sm: 3 }, border: "1px solid", borderColor: "divider" }}>
        <Stack spacing={0.75} sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight={800}>
            {data.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Browse sections and reveal answers when you are ready.
          </Typography>
        </Stack>

        {data.sections.map((section, index) => (
          <SectionItem key={`${section.name}-${index}`} section={section} />
        ))}

        {data.questions.length > 0 && (
          <Box sx={{ mt: data.sections.length ? 3 : 0 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
              General questions
            </Typography>
            {data.questions.map((question, index) => (
              <QuestionItem
                key={`${question.name}-${index}`}
                question={question}
                index={index}
              />
            ))}
          </Box>
        )}
      </Paper>
    </Box>
  );
}
