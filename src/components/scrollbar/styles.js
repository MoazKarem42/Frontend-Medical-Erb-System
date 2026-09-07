import SimpleBar from 'simplebar-react';

import { alpha, styled } from '@mui/material/styles';

// ----------------------------------------------------------------------

export const StyledRootScrollbar = styled('div')(() => ({
  flexGrow: 1,
  height: '100%',
  overflow: 'hidden',
}));

export const StyledScrollbar = styled(SimpleBar)(({ theme }) => {
  const isDark = theme.palette.mode === 'dark';
  
  return {
    maxHeight: '100%',
    '& .simplebar-scrollbar': {
      opacity: 0, // Hidden by default
      transition: 'opacity 0.2s ease-in-out',
      '&:before': {
        backgroundColor: isDark 
          ? alpha(theme.palette.grey[400], 0.48)
          : alpha(theme.palette.grey[600], 0.48),
      },
      '&.simplebar-visible': {
        opacity: 1, // Only visible when actively scrolling
      },
    },
    '& .simplebar-mask': {
      zIndex: 'inherit',
    },
  };
});
