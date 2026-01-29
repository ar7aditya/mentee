import React, { useState } from 'react';
import {
  Box,
  Card as MUICard,
  CardContent,
  Typography,
  Checkbox,
  Button as MUIButton,
  Alert,
  Grid,
  Chip,
  useTheme,
} from '@mui/material';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

export interface ComplianceItem {
  id: string;
  title: string;
  description: string;
  type: 'nda' | 'contract' | 'training' | 'documentation';
  required: boolean;
  completed: boolean;
  dueDate?: string;
  documentUrl?: string;
}

interface ComplianceChecklistProps {
  items?: ComplianceItem[];
  onItemToggle?: (itemId: string) => void;
  onDownloadDocument?: (itemId: string) => void;
  readOnly?: boolean;
}

/* ---------- helpers ---------- */

const getTypeColor = (
  type: string
): 'default' | 'primary' | 'secondary' | 'error' | 'warning' | 'info' => {
  switch (type) {
    case 'nda':
      return 'error';
    case 'contract':
      return 'warning';
    case 'training':
      return 'info';
    case 'documentation':
    default:
      return 'default';
  }
};

const getTypeLabel = (type: string): string => {
  switch (type) {
    case 'nda':
      return 'Legal Agreement';
    case 'contract':
      return 'Contract';
    case 'training':
      return 'Training Required';
    case 'documentation':
    default:
      return 'Documentation';
  }
};

/* ---------- component ---------- */

export const ComplianceChecklist: React.FC<ComplianceChecklistProps> = ({
  items = [],
  onItemToggle,
  onDownloadDocument,
  readOnly = false,
}) => {
  const theme = useTheme();
  const [checklistItems, setChecklistItems] = useState(items);

  const handleToggle = (itemId: string) => {
    if (readOnly) return;
    setChecklistItems(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );
    onItemToggle?.(itemId);
  };

  const completedCount = checklistItems.filter(i => i.completed).length;
  const totalCount = checklistItems.length;
  const requiredItems = checklistItems.filter(i => i.required);
  const optionalItems = checklistItems.filter(i => !i.required);
  const requiredCompleted = requiredItems.filter(i => i.completed).length;
  const completionPercentage = Math.round((completedCount / totalCount) * 100);
  const allRequiredDone = requiredCompleted === requiredItems.length;

  /* ---------- reusable card styles ---------- */

  const baseCardSx = {
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: 1,
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Summary */}
      <MUICard sx={baseCardSx}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" fontWeight={700}>
              Compliance Checklist
            </Typography>
            {allRequiredDone && (
              <Chip
                icon={<CheckCircle size={16} />}
                label="All Required"
                color="success"
                sx={{ fontWeight: 600 }}
              />
            )}
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={6} sm={3}>
              <Typography variant="caption" color="text.secondary">
                Overall Progress
              </Typography>
              <Typography variant="h6" color="primary.main" fontWeight={700}>
                {completionPercentage}%
              </Typography>
              <Box
                sx={{
                  mt: 1,
                  height: 4,
                  backgroundColor: theme.palette.action.disabledBackground,
                  borderRadius: 2,
                  overflow: 'hidden',
                }}
              >
                <Box
                  sx={{
                    height: '100%',
                    width: `${completionPercentage}%`,
                    backgroundColor: theme.palette.primary.main,
                  }}
                />
              </Box>
            </Grid>

            <Grid item xs={6} sm={3}>
              <Typography variant="caption" color="text.secondary">
                Completed
              </Typography>
              <Typography variant="h6" color="success.main" fontWeight={700}>
                {completedCount}/{totalCount}
              </Typography>
            </Grid>

            <Grid item xs={6} sm={3}>
              <Typography variant="caption" color="text.secondary">
                Required
              </Typography>
              <Typography variant="h6" color="primary.main" fontWeight={700}>
                {requiredCompleted}/{requiredItems.length}
              </Typography>
            </Grid>

            <Grid item xs={6} sm={3}>
              <Typography variant="caption" color="text.secondary">
                Status
              </Typography>
              <Typography
                variant="h6"
                fontWeight={700}
                color={allRequiredDone ? 'success.main' : 'error.main'}
              >
                {allRequiredDone ? 'Ready' : 'In Progress'}
              </Typography>
            </Grid>
          </Grid>

          {!allRequiredDone && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              You must complete all required items before proceeding.
            </Alert>
          )}
        </CardContent>
      </MUICard>

      {/* Required Items */}
      {requiredItems.map(item => (
        <MUICard
          key={item.id}
          sx={{
            ...baseCardSx,
            borderColor: item.completed
              ? theme.palette.success.main
              : theme.palette.divider,
          }}
        >
          <CardContent>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Checkbox
                checked={item.completed}
                onChange={() => handleToggle(item.id)}
                disabled={readOnly}
                color="success"
              />

              <Box sx={{ flex: 1 }}>
                <Typography
                  fontWeight={700}
                  sx={{
                    textDecoration: item.completed ? 'line-through' : 'none',
                    color: item.completed
                      ? theme.palette.success.main
                      : theme.palette.text.primary,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  {item.description}
                </Typography>

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    size="small"
                    label={getTypeLabel(item.type)}
                    color={getTypeColor(item.type)}
                    variant="outlined"
                  />

                  {item.documentUrl && (
                    <MUIButton
                      size="small"
                      variant="outlined"
                      onClick={() => onDownloadDocument?.(item.id)}
                    >
                      Download
                    </MUIButton>
                  )}

                  {item.dueDate && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Clock size={14} />
                      <Typography variant="caption" color="text.secondary">
                        Due {new Date(item.dueDate).toLocaleDateString()}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          </CardContent>
        </MUICard>
      ))}
    </Box>
  );
};

export default ComplianceChecklist;
