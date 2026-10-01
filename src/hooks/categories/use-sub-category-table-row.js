import { useState } from 'react';

export default function useSubCategoryTableRow({ row, categoryMap }) {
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
  const slug = row?.slug || '';

  // row.category might be an ObjectId string or an object { _id, name }
  const categoryId = typeof row?.category === 'object' ? row.category?._id : row?.category;
  const categoryName =
    typeof row?.category === 'object'
      ? row.category?.name
      : categoryMap?.[categoryId] || categoryId || '—';

  return {
    _id,
    name,
    slug,
    categoryId,
    categoryName,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
}
