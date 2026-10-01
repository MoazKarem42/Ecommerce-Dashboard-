import PropTypes from 'prop-types';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import { mainCardStyle } from 'src/shared';
import CategoryDropdownActions from '../../category-dropdown-actions';
import useCategoryCard from 'src/hooks/categories/use-category-card';

const CategoryCard = ({ row, onEdit, onViewDetails, onViewSubCategories, onDelete }) => {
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
  } = useCategoryCard({ row });

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return (
    <Box onContextMenu={handleContextMenu} sx={mainCardStyle} p={2.5}>
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Stack
          onClick={() => onViewDetails?.(row)}
          direction="row"
          spacing={2}
          sx={{ flex: 1, cursor: 'pointer', alignItems: 'center' }}
        >
          <Avatar
            variant="rounded"
            sx={{
              width: 52,
              height: 52,
              borderRadius: 1.5,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
              fontWeight: 700,
              fontSize: '1.25rem',
            }}
            src={image || undefined}
          >
            {name ? (
              name.charAt(0).toUpperCase()
            ) : (
              <Iconify icon="solar:folder-with-files-bold" width={26} />
            )}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle1" noWrap sx={{ fontWeight: 600 }}>
              {name || '—'}
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap sx={{ fontSize: 13 }}>
              {slug || '—'}
            </Typography>
          </Box>
        </Stack>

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
      </Stack>

      <Stack
        direction="row"
        alignItems="center"
        spacing={0.75}
        mt={2.5}
        sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}
      >
        <Iconify icon="circum:calendar-date" width={16} />
        <Typography variant="caption" color="text.secondary">
          {formatDate(createdAt)}
        </Typography>
      </Stack>
    </Box>
  );
};

CategoryCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onViewSubCategories: PropTypes.func,
  onDelete: PropTypes.func,
};

export default CategoryCard;
