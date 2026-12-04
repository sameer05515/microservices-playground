import React,{ useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Chip,
  Link,
  Stack,
  Typography
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function getFileLabel(file) {
  if (typeof file === "string") return file;
  return file?.name || file?.filename || "Attachment";
}

function getFileUrl(file) {
  if (typeof file === "string") return file;
  return file?.url || file?.downloadUrl || file?.href || null;
}

export default function QuestionItem({ question, index, initiallyShowAnswer = false }) {
  const [showAnswer, setShowAnswer] = useState(initiallyShowAnswer);

  return (
    <Accordion
      disableGutters
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "8px !important",
        mb: 1,
        "&:before": { display: "none" }
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Chip label={`Q${index + 1}`} size="small" color="primary" variant="outlined" />
          <Typography fontWeight={600}>{question.name}</Typography>
        </Stack>
      </AccordionSummary>

      <AccordionDetails sx={{ pt: 0 }}>
        <Stack spacing={2}>
          <Box>
            <button
              type="button"
              onClick={() => setShowAnswer((current) => !current)}
              style={{
                border: 0,
                background: "none",
                color: "#2457a7",
                cursor: "pointer",
                padding: 0,
                font: "inherit",
                fontWeight: 600
              }}
            >
              {showAnswer ? "Hide answer" : "Show answer"}
            </button>
          </Box>

          {showAnswer && (
            <Box>
              <Typography variant="subtitle2" gutterBottom>Answer</Typography>
              {question.answers.length > 0 ? (
                <Stack spacing={1}>
                  {question.answers.map((answer, answerIndex) => (
                    <Typography key={answerIndex} variant="body2">
                      {question.answers.length > 1 ? `${answerIndex + 1}. ` : ""}
                      {String(answer)}
                    </Typography>
                  ))}
                </Stack>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No answer added.
                </Typography>
              )}
            </Box>
          )}

          {question.answerFiles.length > 0 && (
            <Box>
              <Typography variant="subtitle2" gutterBottom>Answer files</Typography>
              <Stack spacing={0.5}>
                {question.answerFiles.map((file, fileIndex) => {
                  const url = getFileUrl(file);
                  const label = getFileLabel(file);
                  return url ? (
                    <Link key={fileIndex} href={url} target="_blank" rel="noreferrer">
                      {label}
                    </Link>
                  ) : (
                    <Typography key={fileIndex} variant="body2">{label}</Typography>
                  );
                })}
              </Stack>
            </Box>
          )}
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
