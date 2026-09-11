import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

import useCreateEditService from './hooks/use-create-edit-service';

export default function ServiceCreateEditPopup({ handleClose, open, data }) {
  const { t, loading, methods, branchOptions, categoryOptions, onSubmit } = useCreateEditService({
    handleClose,
    data,
    open,
  });

  const isEdit = Boolean(data && (data._id || data.id));

  return (
    <PopupModal
      width="medium"
      title={
        isEdit
          ? t('services.form.edit_service') || 'Edit Service'
          : t('services.form.add_new_service') || 'Add New Service'
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          {/* Service Name */}
          <RHFTextField
            name="name"
            label={t('services.form.name') || 'Service Name'}
            placeholder={
              t('services.form.name_placeholder') || 'Enter service name (e.g. Dental Checkup)'
            }
          />

          {/* Branch Select */}
          <RHFSelect
            name="branch"
            label={t('services.form.branch') || 'Branch'}
            placeholder={t('services.form.branch_placeholder') || 'Select Branch'}
            options={branchOptions}
          />

          {/* Category Select */}
          <RHFSelect
            name="category"
            label={t('services.form.category') || 'Category'}
            placeholder={t('services.form.category_placeholder') || 'Select Category'}
            options={categoryOptions}
          />

          {/* Price & Duration */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <RHFTextField
              name="price"
              type="number"
              label={t('services.form.price') || 'Price'}
              placeholder={t('services.form.price_placeholder') || '0.00'}
              sx={{ flex: 1 }}
            />

            <RHFTextField
              name="duration"
              type="number"
              label={t('services.form.duration') || 'Duration (Minutes)'}
              placeholder={t('services.form.duration_placeholder') || '30'}
              sx={{ flex: 1 }}
            />
          </Stack>

          {/* Description */}
          <RHFTextField
            name="description"
            multiline
            rows={3}
            label={t('services.form.description') || 'Description'}
            placeholder={
              t('services.form.description_placeholder') || 'Enter optional service description...'
            }
          />

          {/* Action Buttons */}
          <Stack direction="row" spacing={1.5} justifyContent="flex-end" sx={{ pt: 1 }}>
            <Button variant="outlined" color="inherit" onClick={handleClose}>
              {t('services.form.cancel') || 'Cancel'}
            </Button>

            <LoadingButton type="submit" variant="contained" loading={loading}>
              {isEdit
                ? t('services.form.update') || 'Save Changes'
                : t('services.form.create') || 'Create Service'}
            </LoadingButton>
          </Stack>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
}

ServiceCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
