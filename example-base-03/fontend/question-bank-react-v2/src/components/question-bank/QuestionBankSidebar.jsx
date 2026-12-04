import { Box, Divider, List, Paper, Stack, Typography } from "@mui/material";
import SectionTreeItem from "./SectionTreeItem";
import QuestionListItem from "./QuestionListItem";

export default function QuestionBankSidebar({ data }) {
  return (
    <Paper
      variant="outlined"
      sx={{ height: { md: "calc(100vh - 150px)" }, overflow: "auto", p: 1.5 }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 1, py: 1 }}>
        <Typography fontWeight={800}>Contents</Typography>
        <Typography variant="caption" color="text.secondary">
          {data.sections.length} sections
        </Typography>
      </Stack>
      <Divider sx={{ mb: 1 }} />
      <List dense disablePadding>
        {data.sections.map((section) => (
          <SectionTreeItem key={section.id} section={section} />
        ))}
      </List>

      {data.questions.length > 0 && (
        <Box sx={{ mt: 1 }}>
          <Divider sx={{ mb: 1 }} />
          <Typography variant="overline" color="text.secondary" sx={{ px: 1 }}>
            General questions
          </Typography>
          {data.questions.map((question, index) => (
            <QuestionListItem key={question.id} question={question} index={index} />
          ))}
        </Box>
      )}
    </Paper>
  );
}
