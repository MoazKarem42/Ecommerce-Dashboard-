import PropTypes from 'prop-types';
import Avatar from '@mui/material/Avatar';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

import Iconify from 'src/components/iconify';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';
import UseDropdownActions from '../../user-dropdown-actions';
import useUserTableRow from '../../hooks/use-table-row';

export default function UserTableRow({
  row,
  selected,
  onEdit,
  onViewDetails,
  onDelete,
}) {
  const {
    name,
    avatar,
    email,
    phone,
    role,
    isActive,
    loading,
    roleChanging,
    isCurrentUser,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    handleRoleChange,
  } = useUserTableRow({ row });

  const roleControl = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Select
        size="small"
        value={role}
        disabled={isCurrentUser || roleChanging}
        onChange={(e) => handleRoleChange(e.target.value)}
        sx={{
          minWidth: 100,
          height: 32,
          fontSize: '0.8125rem',
          fontWeight: 600,
          textTransform: 'capitalize',
          borderRadius: 1,
        }}
      >
        <MenuItem value="user">User</MenuItem>
        <MenuItem value="admin">Admin</MenuItem>
        <MenuItem value="manager">Manager</MenuItem>
      </Select>
      {roleChanging && <CircularProgress size={16} />}
    </Box>
  );

  return (
    <>
      {loading && <LoaderOverlay />}
      <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
        {/* User column (Avatar + Name) */}
        <TableCell
          sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
          onClick={() => onViewDetails?.(row)}
        >
          <Avatar
            alt={name}
            src={avatar || undefined}
            sx={{
              mr: 2,
              width: 36,
              height: 36,
              borderRadius: 1,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
              fontWeight: 600,
            }}
          >
            {name ? name.charAt(0).toUpperCase() : <Iconify icon="solar:user-bold" width={20} />}
          </Avatar>
          <Box sx={{ typography: 'subtitle2', cursor: 'pointer' }}>
            {name || '—'}
            {isCurrentUser && (
              <Chip label="You" size="small" color="primary" sx={{ ml: 1, height: 18, fontSize: '0.65rem' }} />
            )}
          </Box>
        </TableCell>

        {/* Email */}
        <TableCell>{email || '—'}</TableCell>

        {/* Phone */}
        <TableCell>{phone || '—'}</TableCell>

        {/* Role Control */}
        <TableCell>
          {isCurrentUser ? (
            <Tooltip title="You cannot change your own role" arrow>
              <span>{roleControl}</span>
            </Tooltip>
          ) : (
            roleControl
          )}
        </TableCell>

        {/* Status */}
        <TableCell>
          <Chip
            size="small"
            variant="soft"
            color={isActive ? 'success' : 'error'}
            label={isActive ? 'Active' : 'Deactivated'}
            sx={{ fontWeight: 600 }}
          />
        </TableCell>

        {/* Actions Dropdown */}
        <TableCell align="right">
          <UseDropdownActions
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
    </>
  );
}

UserTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};