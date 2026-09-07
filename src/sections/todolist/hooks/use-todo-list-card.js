import { useState } from 'react';
import dayjs from 'dayjs';

// Import from Components
import { usePopover } from 'src/components/custom-popover';

export const useToDoListCard = () => {
  const statusPopover = usePopover();
  const priorityPopover = usePopover();

  function formatDateTime(date) {
    return dayjs(date).format('MMM D, YYYY');
  }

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
    statusPopover,
    priorityPopover,
    formatDateTime,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  };
};