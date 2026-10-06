import { useState } from 'react';

export default function useContactTableRow({ row }) {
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

  const _id = row?._id || '';
  const name = row?.name || '';
  const email = row?.email || '';
  const phone = row?.phone || '';
  const subject = row?.subject || '';
  const message = row?.message || '';
  const status = row?.status || 'pending';
  const isRead = Boolean(row?.isRead);
  const reply = row?.reply || '';
  const user = row?.user || null;
  const createdAt = row?.createdAt || '';

  return {
    _id,
    name,
    email,
    phone,
    subject,
    message,
    status,
    isRead,
    reply,
    user,
    createdAt,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
}
