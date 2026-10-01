import PropTypes from 'prop-types';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import CustomPopover from 'src/components/custom-popover';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

const SubCategoryDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslate();
  const open = Boolean(anchorEl) || Boolean(mousePos);

  return (
    <>
      <IconButton
        color={open ? 'primary' : 'default'}
        onClick={handleIconClick}
        sx={{
          height: 32,
          width: 32,
        }}
      >
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>

      <CustomPopover
        open={open}
        onClose={handleClose}
        anchorEl={anchorEl}
        anchorReference={mousePos ? 'anchorPosition' : 'anchorEl'}
        anchorPosition={mousePos ? { top: mousePos.mouseY, left: mousePos.mouseX } : undefined}
        arrow="right-top"
        sx={{ width: 160 }}
      >
        <MenuItem
          onClick={() => {
            handleClose();
            onEdit?.(row);
          }}
        >
          <Iconify icon="solar:pen-bold" sx={{ mr: 1 }} />
          {t('common.edit') || 'Edit'}
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            onDelete?.(row);
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" sx={{ mr: 1 }} />
          {t('common.delete') || 'Delete'}
        </MenuItem>
      </CustomPopover>
    </>
  );
};

SubCategoryDropdownActions.propTypes = {
  row: PropTypes.object.isRequired,
  anchorEl: PropTypes.any,
  mousePos: PropTypes.any,
  handleIconClick: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
};

export default SubCategoryDropdownActions;
