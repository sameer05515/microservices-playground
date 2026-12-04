import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import { useState } from "react";
import { useQuestionBank } from "../../context/QuestionBankContext";

function fileName(file) {
  if (typeof file === "string") return file;
  return file?.name || file?.filename || "Attachment";
}

function fileUrl(file) {
  if (typeof file === "string") return file;
  return file?.url || file?.downloadUrl || file?.href || null;
}

export default function QuestionViewer({ question, onEditQuestion }) {
  const [answerVisible, setAnswerVisible] = useState(true);
  const { selectedQuestionId } = useQuestionBank();

  if (!question) {
    return (
      <Paper variant="outlined" sx={{ minHeight: 300, p: 4, display: "grid", placeItems: "center" }}>
        <Stack alignItems="center" spacing={1}>
          <Typography variant="h6">Select a question</Typography>
          <Typography color="text.secondary" variant="body2">
            Choose a question from the navigation panel to view its answer.
          </Typography>
        </Stack>
      </Paper>
    );
  }

  return (
    <Paper variant="outlined" sx={{ minHeight: 300, p: { xs: 2, sm: 3 } }}>
      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={2}>
        <Box>
          <Chip label="Question" color="primary" size="small" sx={{ mb: 1 }} />
          <Typography variant="h5" fontWeight={800}>{question.name}</Typography>
        </Box>
        {onEditQuestion && (
          <Button
            variant="outlined"
            startIcon={<EditOutlinedIcon />}
            onClick={() => onEditQuestion(question)}
            sx={{ alignSelf: { sm: "flex-start" } }}
          >
            Edit
          </Button>
        )}
      </Stack>

      <Divider sx={{ my: 3 }} />

      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="h6" fontWeight={700}>Answer</Typography>
        <Button size="small" onClick={() => setAnswerVisible((value) => !value)}>
          {answerVisible ? "Hide answer" : "Show answer"}
        </Button>
      </Stack>

      {answerVisible && (
        question.answers.length > 0 ? (
          <Stack spacing={1.5}>
            {question.answers.map((answer, index) => (
              <Stack direction="row" spacing={1.5} key={index}>
                <Typography color="text.secondary" fontWeight={700}>{index + 1}.</Typography>
                <Typography sx={{ whiteSpace: "pre-wrap" }}>{String(answer)}</Typography>
              </Stack>
            ))}
          </Stack>
        ) : (
          <Alert severity="info">No answer has been added to this question yet.</Alert>
        )
      )}

      {question.answerFiles.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
            Answer attachments
          </Typography>
          <Stack spacing={1}>
            {question.answerFiles.map((file, index) => {
              const url = fileUrl(file);
              const label = fileName(file);
              return (
                <Stack key={index} direction="row" spacing={1} alignItems="center">
                  <AttachFileOutlinedIcon fontSize="small" color="action" />
                  {url ? (
                    <a href={url} target="_blank" rel="noreferrer">{label}</a>
                  ) : (
                    <Typography variant="body2">{label}</Typography>
                  )}
                </Stack>
              );
            })}
          </Stack>
        </>
      )}
      <Box sx={{ mt: 3 }}>
        <Typography variant="caption" color="text.secondary">
          Question ID: {selectedQuestionId}
        </Typography>
      </Box>
    </Paper>
  );
}
