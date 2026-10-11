import { useState } from 'react';

export default function useCouponTableRow({ row }) {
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
  const discount = row?.discount ?? 0;
  const expire = row?.expire || '';
  const createdAt = row?.createdAt || '';

  return {
    _id,
    name,
    discount,
    expire,
    createdAt,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
}
