import PropTypes from 'prop-types';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';

import Iconify from 'src/components/iconify';
import useAboutTableRow from 'src/hooks/about/use-table-row';
import AboutDropdownActions from '../../about-dropdown-actions';

export default function AboutTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onDelete,
}) {
  const {
    title,
    description,
    createdAt,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useAboutTableRow({ row });

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return (
    <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
      {/* Title column */}
      <TableCell
        sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        onClick={() => onViewDetails?.(row)}
      >
        <Avatar
          variant="rounded"
          sx={{
            mr: 2,
            width: 40,
            height: 40,
            borderRadius: 1,
            bgcolor: 'primary.lighter',
            color: 'primary.main',
            fontWeight: 600,
          }}
        >
          {title ? title.charAt(0).toUpperCase() : <Iconify icon="solar:info-circle-bold" width={20} />}
        </Avatar>
        <Box sx={{ typography: 'subtitle2', fontWeight: 600 }}>
          {title || '—'}
        </Box>
      </TableCell>

      {/* Description Snippet */}
      <TableCell sx={{ maxWidth: 380 }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {description || '—'}
        </Typography>
      </TableCell>

      {/* Created At */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDate(createdAt)}
        </Typography>
      </TableCell>

      {/* Actions */}
      <TableCell align="right">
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
      </TableCell>
    </TableRow>
  );
}

AboutTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};
