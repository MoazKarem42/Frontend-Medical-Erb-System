import PropTypes from 'prop-types';

import LoadingButton from '@mui/lab/LoadingButton';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import ConfirmDialog from 'src/components/custom-dialog/confirm-dialog';

export default function PatientConfirmDialogs({
  confirm,
  closeConfirm,
  loading,
  onDelete,
}) {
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
          title={t('patients.confirm.delete_title')}
          content={t('patients.confirm.delete_message')}
          icon={<Iconify icon="iconamoon:trash-light" width={24} />}
          action={
            <LoadingButton
              loading={loading}
              variant="contained"
              color="error"
              fullWidth
              onClick={onDelete}
            >
              {t('patients.confirm.yes_delete')}
            </LoadingButton>
          }
        />
      );

    default:
      return null;
  }
}

PatientConfirmDialogs.propTypes = {
  confirm: PropTypes.shape({
    type: PropTypes.string,
    data: PropTypes.object,
  }).isRequired,
  closeConfirm: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  onDelete: PropTypes.func.isRequired,
};
