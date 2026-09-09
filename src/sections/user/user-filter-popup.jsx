import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect } from 'src/components/hook-form';

// Hooks
import { useUserFilterPopup } from './hooks/use-filter';
import { useTranslate } from '@/locales';

const ROLES_OPTIONS = [
  { value: 'admin', label: 'Admin' },
  { value: 'doctor', label: 'Doctor' },
  { value: 'receptionist', label: 'Receptionist' },
  { value: 'accountant', label: 'Accountant' },
  { value: 'nurse', label: 'Nurse' },
];

const STATUS_OPTIONS = [
  { value: 'true', label: 'Active' },
  { value: 'false', label: 'Deactivated' },
];

const UserFilterPopup = (props) => {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;
  const { t } = useTranslate();

  const { loading, methods, onSubmit, handleClearAllClick } = useUserFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
  });

  return (
    <PopupModal
      width="large"
      title={t('users.filter_popup.title') || 'Filter Users'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('users.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack flexDirection="column" spacing={2} mt={1}>
          <RHFSelect
            name="role"
            label={t('users.filter_popup.fields.role.label') || 'Role'}
            placeholder={t('users.filter_popup.fields.role.placeholder') || 'Select Role'}
            options={ROLES_OPTIONS}
            noSearch
          />

          <RHFSelect
            name="isActive"
            label={t('users.filter_popup.fields.status.label') || 'Status'}
            placeholder={t('users.filter_popup.fields.status.placeholder') || 'Select Status'}
            options={STATUS_OPTIONS}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <Button loading={loading} variant="contained" type="submit">
            {t('users.filter_popup.buttons.filter') || 'Apply Filter'}
          </Button>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default UserFilterPopup;

UserFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
