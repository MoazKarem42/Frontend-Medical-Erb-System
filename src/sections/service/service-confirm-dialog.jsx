import PropTypes from 'prop-types';

import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';

export default function ServiceConfirmDialogs({ confirm, closeConfirm, loading, onDelete }) {
  const { t } = useTranslate();

  if (!confirm.type) return null;

  const commonProps = {
    open: true,
    onClose: closeConfirm,
  };

  switch (confirm.type) {
    case 'delete':
      return (
        <ConfirmDialog
          {...commonProps}
          title={t('services.confirm.delete_title') || 'Delete Service'}
          content={
            t('services.confirm.delete_message') ||
            'Are you sure you want to permanently delete this service? This action cannot be undone.'
          }
          icon={<Iconify icon="solar:trash-bin-trash-bold-duotone" width={28} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('services.confirm.yes_delete') || 'Yes, Delete'}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

ServiceConfirmDialogs.propTypes = {
  confirm: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDelete: PropTypes.func.isRequired,
};
