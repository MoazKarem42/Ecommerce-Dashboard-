import { useState } from 'react';
import { useTranslate } from 'src/locales';

export default function useUserCard({ row }) {
  const { t } = useTranslate();
  const name = row.name || '';
  const email = row.email || '';
  const role = row.role || 'user';
  const avatar = row.profileImg || row.avatar || '';
  const isActive = Boolean(row.active ?? row.isActive);

  const [anchorEl, setAnchorEl] = useState(null);
  const [mousePos, setMousePos] = useState(null);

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

  const statusLabel = isActive ? 'Active' : 'Deactivated';

  return {
    t,
    name,
    email,
    role,
    avatar,
    isActive,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    statusLabel,
  };
}
