import PropTypes from 'prop-types';
import { Box, Dialog, Stack, Typography } from '@mui/material';
import Iconify from '../iconify';

export default function PopupModal({
  handleClose,
  open,
  children,
  sx,
  width,
  title,
  noPadding,
  replacedWithCloseBtn,
  headerSection,
  isOpenRight = false,
}) {
  return (
    <Dialog
      onClose={handleClose}
      open={open}
      // Dialog is portaled but React still bubbles events to ancestors (e.g. a list row
      // onClick). Stop propagation on the paper so clicks inside the modal don't select
      // the row behind it.
      PaperProps={{
        onPointerDown: (e) => e.stopPropagation(),
        onClick: (e) => e.stopPropagation(),
      }}
      // NOT CLOSE WHEN CLICK OUTSIDE
      // disableEscapeKeyDown={true}
      sx={{
        '& .MuiDialog-container': {
          justifyContent: isOpenRight ? 'flex-end' : 'center',
        },
        '& .MuiPaper-root': {
          minHeight: isOpenRight && '100%',
          borderRadius: '0px',
          marginInline: '0px',
          minWidth:
            width === 'xl'
              ? {
                  xs: '99%',
                  sm: '97%',
                  md: '1000px',
                }
              : width === 'large'
                ? { xs: '97%', sm: '95%', md: '800px !important' }
                : { xs: '320px', sm: '450px', md: '500px' },
        },
        ...sx,
      }}
    >
      <Box sx={{ minHeight: '300px' }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="start"
          sx={{
            position: 'relative',
            zIndex: 3,
            borderBottom: '1px solid',
            borderColor: 'divider',
            py: '1rem',
            px: { xs: '.75rem', sm: '.9rem', md: '1.25rem' },
          }}
        >
          {headerSection ? (
            headerSection
          ) : title ? (
            <Typography variant="h5">{title}</Typography>
          ) : (
            <Box />
          )}
          {replacedWithCloseBtn ?? (
            <Iconify
              onClick={handleClose}
              icon="ep:close-bold"
              width="27px"
              height="27px"
              sx={{ color: 'error.main', cursor: 'pointer' }}
            />
          )}
        </Stack>
        <Box
          mt={!noPadding && '1rem'}
          p={!noPadding && { xs: '.75rem', sm: '.9rem', md: '1.25rem' }}
        >
          {children}
        </Box>
      </Box>
    </Dialog>
  );
}

PopupModal.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  children: PropTypes.node,
  sx: PropTypes.object,
  title: PropTypes.string,
  width: PropTypes.string,
  noPadding: PropTypes.bool,
  replacedWithCloseBtn: PropTypes.node,
  headerSection: PropTypes.node,
};
