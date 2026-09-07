import { useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Typography from '@mui/material/Typography';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';
import Iconify from 'src/components/iconify';

const CLOSE_WARNING_MESSAGE =
  'If you close this modal, you will need to go through the Facebook connection process again.';

export default function FacebookPageSelectPopup({
  open,
  handleClose,
  pages,
  selectedPage,
  onPageSelect,
  onSavePage,
  isLoading,
}) {
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const handleCloseClick = () => {
    setShowCloseConfirm(true);
  };

  const handleConfirmClose = () => {
    setShowCloseConfirm(false);
    handleClose();
  };

  const handleCancelClose = () => {
    setShowCloseConfirm(false);
  };

  return (
    <>
      <PopupModal
        open={open}
        handleClose={handleCloseClick}
        title="Select Facebook Page"
        width="large"
      >
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Choose the Facebook Page you want to connect to your account.
          </Typography>
          <RadioGroup
            value={selectedPage?.id || ''}
            onChange={(e) => onPageSelect(e.target.value)}
          >
            {pages.map((page) => (
              <FormControlLabel
                key={page.id}
                value={page.id}
                control={<Radio />}
                label={`${page.name} (${page.id})`}
              />
            ))}
          </RadioGroup>
          <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={handleCloseClick} disabled={isLoading}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={onSavePage}
              disabled={isLoading}
            >
              Save Page
            </Button>
          </Box>
        </Box>
      </PopupModal>

      <ConfirmDialog
        open={showCloseConfirm}
        onClose={handleCancelClose}
        icon={<Iconify icon="eva:alert-triangle-fill" color="background.paper" width={24} />}
        color="warning.main"
        title="Close Without Saving?"
        content={CLOSE_WARNING_MESSAGE}
        action={
          <Button variant="contained" color="warning" fullWidth onClick={handleConfirmClose}>
            Yes, Close
          </Button>
        }
      />
    </>
  );
}

FacebookPageSelectPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  pages: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      access_token: PropTypes.string,
    })
  ).isRequired,
  selectedPage: PropTypes.object,
  onPageSelect: PropTypes.func.isRequired,
  onSavePage: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};
