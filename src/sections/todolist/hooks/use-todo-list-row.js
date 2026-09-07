import { useState } from 'react';

// Import from Components
import { usePopover } from 'src/components/custom-popover';

export const useToDoListTableRow = () => {
  const [loading, setLoading] = useState(false);

  const priorityPopover = usePopover();
  const statusPopover = usePopover();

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

  return {
    loading,
    setLoading,
    priorityPopover,
    statusPopover,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
};