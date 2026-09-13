import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import FormProvider, { RHFSelect } from 'src/components/hook-form';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

import { useInvoiceFilterPopup } from './hooks/use-invoice-filter-popup';

export default function InvoiceFilterPopup(props) {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;

  const {
    t,
    loading,
    methods,
    branchOptions,
    doctorOptions,
    patientOptions,
    serviceOptions,
    statusOptions,
    onSubmit,
    handleClearAllClick,
  } = useInvoiceFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
    open,
  });

  return (
    <PopupModal
      width="large"
      title={t('invoices.filter_popup.title') || 'Filter Invoices'}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={{ cursor: 'pointer', fontWeight: 600 }}
        >
          {t('invoices.filter_popup.buttons.clear_all') || 'Clear All'}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2} mt={1}>
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('invoices.filter_popup.fields.branch.label') || 'Branch'}
              placeholder={t('invoices.filter_popup.fields.branch.placeholder') || 'Select Branch'}
              options={branchOptions}
              noSearch
            />
            <RHFSelect
              name="doctor"
              label={t('invoices.filter_popup.fields.doctor.label') || 'Doctor'}
              placeholder={t('invoices.filter_popup.fields.doctor.placeholder') || 'Select Doctor'}
              options={doctorOptions}
              noSearch
            />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="patient"
              label={t('invoices.filter_popup.fields.patient.label') || 'Patient'}
              placeholder={t('invoices.filter_popup.fields.patient.placeholder') || 'Select Patient'}
              options={patientOptions}
              noSearch
            />
            <RHFSelect
              name="service"
              label={t('invoices.filter_popup.fields.service.label') || 'Service'}
              placeholder={t('invoices.filter_popup.fields.service.placeholder') || 'Select Service'}
              options={serviceOptions}
              noSearch
            />
          </Stack>

          <RHFSelect
            name="status"
            label={t('invoices.filter_popup.fields.status.label') || 'Invoice Status'}
            placeholder={t('invoices.filter_popup.fields.status.placeholder') || 'Select Status'}
            options={statusOptions}
            noSearch
          />
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('invoices.filter_popup.buttons.cancel') || t('common.cancel') || 'Cancel'}
          </Button>
          <LoadingButton loading={loading} variant="contained" type="submit">
            {t('invoices.filter_popup.buttons.filter') || 'Apply Filter'}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

InvoiceFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onFiltersChange: PropTypes.func.isRequired,
  handleClearFilters: PropTypes.func.isRequired,
};
