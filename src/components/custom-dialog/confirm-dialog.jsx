import PropTypes from 'prop-types';

import { Box } from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { confirmPopupShape } from '../../icons';
import { confirmModalStyles } from './styles';
import { useTranslate } from '@/locales';

// ----------------------------------------------------------------------

export default function ConfirmDialog({
  title,
  content,
  action,
  open,
  icon,
  color,
  onClose,
  ...other
}) {
  const { t } = useTranslate();

  return (
    <Dialog
      sx={confirmModalStyles}
      fullWidth
      maxWidth="xs"
      open={open}
      onClose={onClose}
      {...other}
    >
      <Box
        sx={{
          color: color,
          position: 'absolute',
        }}
      >
        {confirmPopupShape}
      </Box>
      {icon && (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          mx="auto"
          mt={5}
          sx={{
            width: { xs: 32, md: 40 },
            height: { xs: 32, md: 40 },
            borderRadius: '6px',
            bgcolor: color,
          }}
        >
          {icon}
        </Box>
      )}

      <DialogTitle sx={{ pb: 1 }}>{title}</DialogTitle>

      {content && (
        <DialogContent sx={{ typography: 'body2', color: 'text.secondary' }}>
          {' '}
          {content}{' '}
        </DialogContent>
      )}

      <DialogActions>
        <Button variant="outlined" color="inherit" fullWidth onClick={onClose}>
          {t('common.cancel')}
        </Button>
        {action}
      </DialogActions>
    </Dialog>
  );
}

ConfirmDialog.propTypes = {
  action: PropTypes.node,
  content: PropTypes.node,
  onClose: PropTypes.func,
  open: PropTypes.bool,
  title: PropTypes.string,
};
