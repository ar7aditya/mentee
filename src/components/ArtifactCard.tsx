import React from 'react';
import {
  Box,
  Typography,
  Button,
  Rating,
  Chip,
  useTheme,
} from '@mui/material';
import {
  ExternalLink,
  FileText,
  Code,
  PresentationIcon,
  Link as LinkIcon,
} from 'lucide-react';
import { ProjectArtifact } from '../types';
import { Card } from './Card';

interface ArtifactCardProps {
  artifact: ProjectArtifact;
  onOpen?: () => void;
}

const ArtifactCard: React.FC<ArtifactCardProps> = ({ artifact, onOpen }) => {
  const theme = useTheme();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'code':
        return <Code size={20} color="#4caf50" />;
      case 'document':
        return <FileText size={20} color="#2196f3" />;
      case 'presentation':
        return <PresentationIcon size={20} color="#9c27b0" />;
      case 'link':
        return <LinkIcon size={20} color="#ff9800" />;
      default:
        return <FileText size={20} color={theme.palette.text.secondary} />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'code':
        return 'Code';
      case 'document':
        return 'Document';
      case 'presentation':
        return 'Presentation';
      case 'link':
        return 'Link';
      default:
        return type;
    }
  };

  const getTypeColor = (
    type: string
  ): 'success' | 'info' | 'secondary' | 'warning' => {
    switch (type) {
      case 'code':
        return 'success';
      case 'document':
        return 'info';
      case 'presentation':
        return 'secondary';
      case 'link':
        return 'warning';
      default:
        return 'info';
    }
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ mb: 2 }}>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 1,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {getTypeIcon(artifact.type)}
            <Typography
              sx={{
                fontWeight: 600,
                color: theme.palette.text.primary,
                fontSize: '1rem',
              }}
            >
              {artifact.title}
            </Typography>
          </Box>

          <Chip
            label={getTypeLabel(artifact.type)}
            size="small"
            color={getTypeColor(artifact.type)}
            variant="outlined"
          />
        </Box>

        {/* Description */}
        <Typography
          sx={{
            color: theme.palette.text.secondary,
            fontSize: '0.9rem',
            mb: 1,
          }}
        >
          {artifact.description}
        </Typography>

        {/* Date */}
        <Typography
          sx={{
            color: theme.palette.text.disabled,
            fontSize: '0.8rem',
          }}
        >
          Uploaded: {new Date(artifact.uploadedAt).toLocaleDateString()}
        </Typography>
      </Box>

      {/* Rating */}
      {artifact.rating && (
        <Box sx={{ mb: 2 }}>
          <Typography
            sx={{
              color: theme.palette.text.secondary,
              fontSize: '0.85rem',
              mb: 0.5,
            }}
          >
            Rating
          </Typography>
          <Rating value={artifact.rating} readOnly size="small" />
        </Box>
      )}

      {/* Action */}
      <Box sx={{ mt: 'auto', pt: 1 }}>
        <Button
          fullWidth
          variant="outlined"
          endIcon={<ExternalLink size={16} />}
          onClick={onOpen}
          sx={{
            color: theme.palette.primary.main,
            borderColor: theme.palette.primary.main,
            textTransform: 'none',
            fontWeight: 500,
            '&:hover': {
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? 'rgba(250, 204, 21, 0.1)'
                  : 'rgba(250, 204, 21, 0.15)',
              borderColor: theme.palette.primary.main,
            },
          }}
        >
          View Artifact
        </Button>
      </Box>
    </Card>
  );
};

export default ArtifactCard;
