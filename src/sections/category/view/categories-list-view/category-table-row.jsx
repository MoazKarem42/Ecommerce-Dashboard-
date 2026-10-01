import PropTypes from 'prop-types';
import Avatar from '@mui/material/Avatar';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import useCategoryTableRow from 'src/hooks/categories/use-table-row';
import CategoryDropdownActions from '../../category-dropdown-actions';

export default function CategoryTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onViewSubCategories,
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
  } = useCategoryTableRow({ row });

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
      {/* Category column (Thumbnail + Name) */}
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
          {name ? (
            name.charAt(0).toUpperCase()
          ) : (
            <Iconify icon="solar:folder-with-files-bold" width={22} />
          )}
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
        <CategoryDropdownActions
          row={row}
          onEdit={onEdit}
          onViewDetails={onViewDetails}
          onViewSubCategories={onViewSubCategories}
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

CategoryTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onViewSubCategories: PropTypes.func,
  onDelete: PropTypes.func,
};
