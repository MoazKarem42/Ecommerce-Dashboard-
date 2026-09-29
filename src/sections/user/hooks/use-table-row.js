import { useState } from 'react';
import { useSnackbar } from 'notistack';
import { useAuthContext } from 'src/auth/hooks';
import UserApiEndpoints from 'src/services/user/api';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';

export default function useUserTableRow({ row }) {
  const { enqueueSnackbar } = useSnackbar();
  const { user: currentUser } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [roleChanging, setRoleChanging] = useState(false);

  const [anchorEl, setAnchorEl] = useState(null);
  const [mousePos, setMousePos] = useState(null);

  const isCurrentUser = Boolean(
    currentUser && (currentUser._id === row._id || currentUser.id === row._id || currentUser.email === row.email)
  );

  const handleContextMenu = (e) => {
    e.preventDefault();
    setMousePos({
      mouseX: e.clientX,
      mouseY: e.clientY,
    });
    setAnchorEl(null);
  };

  const handleIconClick = (e) => {
    setAnchorEl(e.currentTarget);
    setMousePos(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMousePos(null);
  };

  const handleRoleChange = async (newRole) => {
    if (isCurrentUser) {
      enqueueSnackbar('You cannot change your own role', { variant: 'warning' });
      return;
    }
    if (newRole === row.role) return;

    try {
      setRoleChanging(true);
      await UserApiEndpoints.changeUserRole(row._id, newRole);
      enqueueSnackbar(`Role updated to ${newRole} successfully`, { variant: 'success' });
      queryClient.invalidateQueries({ queryKey: ['all-users'] });
    } catch (error) {
      const msg = handleApiError(error);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setRoleChanging(false);
    }
  };

  const name = row.name || '';
  const email = row.email || '';
  const phone = row.phone || '';
  const role = row.role || 'user';
  const isActive = Boolean(row.active ?? row.isActive);
  const avatar = row.profileImg || row.avatar || '';
  const statusLabel = isActive ? 'Active' : 'Deactivated';

  return {
    name,
    avatar,
    email,
    phone,
    role,
    isActive,
    loading,
    setLoading,
    roleChanging,
    isCurrentUser,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    handleRoleChange,
    statusLabel,
  };
}
