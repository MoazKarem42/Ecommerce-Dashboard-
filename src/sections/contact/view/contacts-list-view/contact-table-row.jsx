import PropTypes from 'prop-types';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

import Iconify from 'src/components/iconify';
import useContactTableRow from 'src/hooks/contacts/use-table-row';
import ContactStatusDropdown from '../../contact-status-dropdown';
import ContactDropdownActions from '../../contact-dropdown-actions';

export default function ContactTableRow({
  row,
  selected,
  onReply,
  onViewDetails,
  onDelete,
  onUpdateStatus,
}) {
  const {
    name,
    email,
    phone,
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
  } = useContactTableRow({ row });

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return (
    <TableRow
      onContextMenu={handleContextMenu}
      hover
      selected={selected}
      sx={{
        bgcolor: isRead ? 'inherit' : 'action.hover',
      }}
    >
      {/* Sender Column */}
      <TableCell
        sx={{ cursor: 'pointer' }}
        onClick={() => onViewDetails?.(row)}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Avatar
            variant="rounded"
            sx={{
              width: 40,
              height: 40,
              borderRadius: 1,
              bgcolor: isRead ? 'grey.200' : 'primary.lighter',
              color: isRead ? 'text.secondary' : 'primary.main',
              fontWeight: 600,
            }}
          >
            {name ? name.charAt(0).toUpperCase() : <Iconify icon="solar:letter-bold" width={20} />}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" noWrap sx={{ fontWeight: isRead ? 500 : 700 }}>
              {name || '—'}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap display="block">
              {email || phone || '—'}
            </Typography>
          </Box>
        </Stack>
      </TableCell>

      {/* Subject & Preview */}
      <TableCell
        sx={{ maxWidth: 360, cursor: 'pointer' }}
        onClick={() => onViewDetails?.(row)}
      >
        <Typography
          variant="body2"
          noWrap
          sx={{ fontWeight: isRead ? 500 : 700, color: 'text.primary' }}
        >
          {subject || '—'}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {message || '—'}
        </Typography>
        {reply && (
          <Stack direction="row" alignItems="center" spacing={0.5} mt={0.5}>
            <Iconify icon="solar:reply-bold" width={14} sx={{ color: 'success.main' }} />
            <Typography variant="caption" color="success.main" noWrap>
              {reply}
            </Typography>
          </Stack>
        )}
      </TableCell>

      {/* Status (Interactive dropdown) */}
      <TableCell>
        <ContactStatusDropdown row={row} onUpdateStatus={onUpdateStatus} />
      </TableCell>

      {/* Read Status */}
      <TableCell>
        <Chip
          size="small"
          label={isRead ? 'Read' : 'Unread'}
          color={isRead ? 'default' : 'error'}
          variant="soft"
          sx={{ fontWeight: 600 }}
        />
      </TableCell>

      {/* Date */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDate(createdAt)}
        </Typography>
      </TableCell>

      {/* Actions */}
      <TableCell align="right">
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
      </TableCell>
    </TableRow>
  );
}

ContactTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onReply: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
  onUpdateStatus: PropTypes.func,
};
