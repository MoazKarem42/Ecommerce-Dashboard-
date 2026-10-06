import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';

import Iconify from 'src/components/iconify';
import { mainCardStyle } from 'src/shared';
import AboutDropdownActions from '../../about-dropdown-actions';
import useAboutCard from 'src/hooks/about/use-about-card';

const AboutCard = ({ row, onEdit, onViewDetails, onDelete }) => {
  const {
    title,
    description,
    createdAt,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useAboutCard({ row });

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return (
    <Box
      onContextMenu={handleContextMenu}
      sx={{
        ...mainCardStyle,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        transition: 'all 0.25s ease-in-out',
        '&:hover': {
          boxShadow: (theme) => theme.customShadows.z12,
        },
      }}
      p={2.5}
    >
      <Box>
        <Stack direction="row" justifyContent="space-between" spacing={2} mb={2}>
          <Stack
            onClick={() => onViewDetails?.(row)}
            direction="row"
            spacing={2}
            sx={{ flex: 1, cursor: 'pointer', alignItems: 'center' }}
          >
            <Avatar
              variant="rounded"
              sx={{
                width: 48,
                height: 48,
                borderRadius: 1.5,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                fontWeight: 700,
                fontSize: '1.25rem',
              }}
            >
              {title ? title.charAt(0).toUpperCase() : <Iconify icon="solar:info-circle-bold" width={24} />}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle1" noWrap sx={{ fontWeight: 600 }}>
                {title || '—'}
              </Typography>
            </Box>
          </Stack>

          <AboutDropdownActions
            row={row}
            onEdit={onEdit}
            onViewDetails={onViewDetails}
            onDelete={onDelete}
            anchorEl={anchorEl}
            mousePos={mousePos}
            handleIconClick={handleIconClick}
            handleClose={handleClose}
          />
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 4,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.6,
          }}
        >
          {description || '—'}
        </Typography>
      </Box>

      <Stack
        direction="row"
        alignItems="center"
        spacing={0.75}
        mt={2.5}
        pt={1.5}
        sx={{
          color: 'text.secondary',
          fontSize: '0.8125rem',
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Iconify icon="circum:calendar-date" width={16} />
        <Typography variant="caption" color="text.secondary">
          {formatDate(createdAt)}
        </Typography>
      </Stack>
    </Box>
  );
};

AboutCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};

export default AboutCard;
