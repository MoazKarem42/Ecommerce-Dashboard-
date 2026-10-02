import { useState } from 'react';

export default function useProductTableRow({ row }) {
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
  const title = row?.title || '';
  const slug = row?.slug || '';
  const price = row?.price;
  const priceAfterDiscount = row?.priceAfterDiscount;
  const quantity = row?.quantity ?? 0;
  const imageCover = row?.imageCover || '';
  const category = row?.category;
  const brand = row?.brand;
  const createdAt = row?.createdAt || '';
  const ratingsAverage = row?.ratingsAverage;

  return {
    _id,
    title,
    slug,
    price,
    priceAfterDiscount,
    quantity,
    imageCover,
    category,
    brand,
    createdAt,
    ratingsAverage,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
}
