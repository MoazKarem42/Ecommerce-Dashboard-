import PropTypes from 'prop-types';
import Avatar from '@mui/material/Avatar';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import useBrandTableRow from 'src/hooks/brands/use-table-row';
import BrandDropdownActions from '../../brand-dropdown-actions';

export default function BrandTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onDelete,
}) {
  const {
    name,
    slug,
    image,
    createdAt,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useBrandTableRow({ row });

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
      {/* Brand column (Thumbnail + Name) */}
      <TableCell
        sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        onClick={() => onViewDetails?.(row)}
      >
        <Avatar
          alt={name}
          src={image || undefined}
          variant="rounded"
          sx={{
            mr: 2,
            width: 44,
            height: 44,
            borderRadius: 1,
            bgcolor: 'primary.lighter',
            color: 'primary.main',
            fontWeight: 600,
          }}
        >
          {name ? name.charAt(0).toUpperCase() : <Iconify icon="solar:tag-bold" width={22} />}
        </Avatar>
        <Box sx={{ typography: 'subtitle2', cursor: 'pointer' }}>
          {name || '—'}
        </Box>
      </TableCell>

      {/* Slug */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {slug || '—'}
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
        <BrandDropdownActions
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

BrandTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};
