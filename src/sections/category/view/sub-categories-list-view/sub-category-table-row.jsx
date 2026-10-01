import PropTypes from 'prop-types';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

import SubCategoryDropdownActions from '../../sub-category-dropdown-actions';
import useSubCategoryTableRow from 'src/hooks/categories/use-sub-category-table-row';

export default function SubCategoryTableRow({
  row,
  selected,
  categoryMap,
  onEdit,
  onDelete,
}) {
  const {
    name,
    slug,
    categoryName,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useSubCategoryTableRow({ row, categoryMap });

  return (
    <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
      {/* Sub-category Name */}
      <TableCell>
        <Box sx={{ typography: 'subtitle2' }}>{name || '—'}</Box>
      </TableCell>

      {/* Parent Category */}
      <TableCell>
        <Chip
          label={categoryName}
          size="small"
          variant="soft"
          color="primary"
          sx={{ fontWeight: 600 }}
        />
      </TableCell>

      {/* Slug */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {slug || '—'}
        </Typography>
      </TableCell>

      {/* Actions */}
      <TableCell align="right">
        <SubCategoryDropdownActions
          row={row}
          onEdit={onEdit}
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

SubCategoryTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  categoryMap: PropTypes.object,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
};
