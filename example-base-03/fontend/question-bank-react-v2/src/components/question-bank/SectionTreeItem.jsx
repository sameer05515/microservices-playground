import { useState } from "react";
import {
  Box,
  Collapse,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import QuestionListItem from "./QuestionListItem";

export default function SectionTreeItem({ section, depth = 0 }) {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasChildren = section.sections.length > 0 || section.questions.length > 0;

  return (
    <Box>
      <Stack direction="row" alignItems="center" sx={{ pl: Math.min(depth, 5) * 1.25 }}>
        <IconButton
          size="small"
          onClick={() => setExpanded((value) => !value)}
          aria-label={expanded ? "Collapse section" : "Expand section"}
          sx={{ width: 28, height: 28 }}
        >
          {expanded ? <ExpandMoreIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
        </IconButton>
        <FolderOutlinedIcon fontSize="small" color="action" sx={{ mr: 1 }} />
        <ListItemButton
          dense
          onClick={() => setExpanded((value) => !value)}
          sx={{ borderRadius: 1, py: 0.25, px: 0.5 }}
        >
          <ListItemText
            primary={section.name}
            primaryTypographyProps={{ variant: "body2", fontWeight: 700, noWrap: true }}
          />
          <Typography variant="caption" color="text.secondary">
            {section.questions.length}
          </Typography>
        </ListItemButton>
      </Stack>

      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <List dense disablePadding>
          {section.sections.map((child) => (
            <SectionTreeItem key={child.id} section={child} depth={depth + 1} />
          ))}
          {section.questions.map((question, index) => (
            <Box key={question.id} sx={{ pl: Math.min(depth + 1, 6) * 1.5 }}>
              <QuestionListItem question={question} index={index} />
            </Box>
          ))}
          {!hasChildren && (
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", pl: 6, py: 0.5 }}>
              Empty section
            </Typography>
          )}
        </List>
      </Collapse>
    </Box>
  );
}
