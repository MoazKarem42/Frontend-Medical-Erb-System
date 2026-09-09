import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, {
  RHFDate,
  RHFSelect,
  RHFSwitch,
  RHFTextField,
  RHFWeekdayToggle,
} from 'src/components/hook-form';

import useDoctorCreateEditPopup from './hooks/use-create-edit-doctor';

const DoctorCreateEditPopup = (props) => {
  const { handleClose, open, data } = props;

  const {
    t,
    loading,
    methods,
    control,
    errors,
    branchOptions,
    weekdayOptions,
    genderOptions,
    password,
    createLoginAccountValue,
    onSubmit,
  } = useDoctorCreateEditPopup({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={data ? t('doctors.form.edit_doctor') : t('doctors.form.add_new_doctor')}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5}>
          {/* Branch & Specialty */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFSelect
              name="branch"
              label={t('doctors.form.branch')}
              placeholder={t('doctors.form.branch_placeholder')}
              options={branchOptions}
              noSearch
            />
            <RHFTextField name="name" label={t('doctors.form.name')} />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="specialty" label={t('doctors.form.specialty')} />
            <RHFSelect
              name="gender"
              label={t('doctors.form.gender')}
              placeholder={t('doctors.form.gender_placeholder')}
              options={genderOptions}
              noSearch
            />
          </Stack>

          {/* Contact Details */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="phone" label={t('doctors.form.phone')} />
            <RHFTextField name="email" label={t('doctors.form.email')} />
          </Stack>

          {/* Professional Credentials */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="qualification" label={t('doctors.form.qualification')} />
            <RHFTextField name="licenseNumber" label={t('doctors.form.license_number')} />
          </Stack>

          {/* Date of birth & Address */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFDate
              name="dateOfBirth"
              control={control}
              errors={errors}
              label={t('doctors.form.date_of_birth')}
              placeholder="YYYY-MM-DD"
              dateFormat="yyyy-MM-dd"
            />
            <RHFTextField name="address" label={t('doctors.form.address')} />
          </Stack>

          {/* Fees */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField
              name="consultationFee"
              type="number"
              label={t('doctors.form.consultation_fee')}
            />
            <RHFTextField
              name="followUpFee"
              type="number"
              label={t('doctors.form.follow_up_fee')}
            />
          </Stack>

          {/* Bio */}
          <RHFTextField name="bio" label={t('doctors.form.bio')} multiline rows={2} />

          {/* Working Days */}
          <Stack spacing={1}>
            <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
              {t('doctors.form.working_days')}
            </Typography>
            <RHFWeekdayToggle name="workingDays" options={weekdayOptions} />
          </Stack>

          {/* Working Hours */}
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFDate
              name="workStartTime"
              control={control}
              errors={errors}
              label={t('doctors.form.work_start_time')}
              placeholder={t('doctors.form.work_start_time') || '09:00'}
              showTimeSelect
              showTimeSelectOnly
              showTimeOnly
              timeIntervals={15}
              timeFormat="HH:mm"
              dateFormat="HH:mm"
            />
            <RHFDate
              name="workEndTime"
              control={control}
              errors={errors}
              label={t('doctors.form.work_end_time')}
              placeholder={t('doctors.form.work_end_time') || '17:00'}
              showTimeSelect
              showTimeSelectOnly
              showTimeOnly
              timeIntervals={15}
              timeFormat="HH:mm"
              dateFormat="HH:mm"
            />
          </Stack>

          {/* Account Creation (New Doctor only) */}
          {!data && (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <RHFSwitch
                name="createLoginAccount"
                label={t('doctors.form.create_login_account')}
              />

              {createLoginAccountValue && (
                <RHFTextField
                  name="password"
                  label={t('doctors.form.password')}
                  type={password.value ? 'text' : 'password'}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={password.onToggle} edge="end">
                          <Iconify
                            icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                          />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            </Stack>
          )}
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={4} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {data ? t('common.save_changes') : t('doctors.form.add_new_doctor_btn')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

DoctorCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default DoctorCreateEditPopup;
