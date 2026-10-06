import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';

import Iconify from 'src/components/iconify';
import { mainCardStyle } from 'src/shared';
import useContactCard from 'src/hooks/contacts/use-contact-card';
import ContactDropdownActions from '../../contact-dropdown-actions';
import ContactStatusDropdown from '../../contact-status-dropdown';

const ContactCard = ({
  row,
  onReply,
  onViewDetails,
  onDelete,
  onUpdateStatus,
}) => {
  const {
    name,
    email,
    subject,
    message,
    isRead,
    reply,
    createdAt,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useContactCard({ row });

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
        bgcolor: isRead ? 'background.paper' : 'action.hover',
        '&:hover': {
          boxShadow: (theme) => theme.customShadows.z12,
        },
      }}
      p={2.5}
    >
      <Box>
        {/* Top Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Stack
            onClick={() => onViewDetails?.(row)}
            direction="row"
            spacing={1.5}
            sx={{ flex: 1, cursor: 'pointer', alignItems: 'center' }}
          >
            <Avatar
              variant="rounded"
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1.5,
                bgcolor: isRead ? 'grey.200' : 'primary.lighter',
                color: isRead ? 'text.secondary' : 'primary.main',
                fontWeight: 700,
                fontSize: '1.15rem',
              }}
            >
              {name ? name.charAt(0).toUpperCase() : <Iconify icon="solar:letter-bold" width={22} />}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: isRead ? 600 : 700 }}>
                {name || '—'}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap display="block">
                {email || '—'}
              </Typography>
            </Box>
          </Stack>

          <ContactDropdownActions
            row={row}
            onReply={onReply}
            onViewDetails={onViewDetails}
            onDelete={onDelete}
            anchorEl={anchorEl}
            mousePos={mousePos}
            handleIconClick={handleIconClick}
            handleClose={handleClose}
          />
        </Stack>

        {/* Subject */}
        <Typography
          variant="subtitle2"
          noWrap
          sx={{ mb: 1, fontWeight: isRead ? 600 : 700, cursor: 'pointer' }}
          onClick={() => onViewDetails?.(row)}
        >
          {subject || '—'}
        </Typography>

        {/* Message preview */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.6,
          }}
        >
          {message || '—'}
        </Typography>

        {reply && (
          <Box
            sx={{
              mt: 1.5,
              p: 1,
              bgcolor: 'success.lighter',
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'success.light',
            }}
          >
            <Typography variant="caption" color="success.dark" sx={{ fontWeight: 600 }}>
              Reply: {reply}
            </Typography>
          </Box>
        )}
      </Box>

      {/* Footer info: Status + Date */}
      <Box mt={2.5} pt={1.5} sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <ContactStatusDropdown row={row} onUpdateStatus={onUpdateStatus} />

          <Stack direction="row" alignItems="center" spacing={1}>
            <Chip
              size="small"
              label={isRead ? 'Read' : 'Unread'}
              color={isRead ? 'default' : 'error'}
              variant="soft"
            />
            <Typography variant="caption" color="text.secondary">
              {formatDate(createdAt)}
            </Typography>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

ContactCard.propTypes = {
  row: PropTypes.object.isRequired,
  onReply: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
  onUpdateStatus: PropTypes.func,
};

export default ContactCard;
