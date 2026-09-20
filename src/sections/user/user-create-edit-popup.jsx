// from mui
import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';

// from components or constants
import PropTypes from 'prop-types';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFSelect } from 'src/components/hook-form/rhf-select';
import Iconify from 'src/components/iconify';

// from hooks
import { useAuthContext } from 'src/auth/hooks';
import useUserCreateEditPopup from './hooks/use-create-edit-user';

const UserCreateEditPopup = (props) => {
  const { handleClose, open, data } = props;
  const { user } = useAuthContext();
  const userRole = user?.data?.role ? String(user?.data?.role).toLowerCase() : '';
  const isSuperAdmin = userRole === 'superadmin';

  const { t, loading, password, methods, roleOptions, clinicOptions, errors, onSubmit } =
    useUserCreateEditPopup({
      handleClose,
      open,
      data,
      isSuperAdmin,
    });

  return (
    <PopupModal
      width="large"
      title={data ? t('users.form.edit_user') : t('users.form.add_new_user')}
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3}>
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="name" label={t('users.form.name')} />
            <RHFTextField name="phone" label={t('users.form.phone')} />
          </Stack>

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <RHFTextField name="email" label={t('users.form.email')} />
            {!data && (
              <RHFTextField
                name="password"
                label={t('users.form.password')}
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

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            {/* الـ role select — لو superadmin هيظهر له option إضافية */}
            <RHFSelect
              sx={{ width: '100%' }}
              name="role"
              label={t('users.form.role')}
              InputLabelProps={{ shrink: true }}
              options={roleOptions}
              noSearch={true}
            />

            {/* clinic select — بيظهر بس لو superadmin */}
            {isSuperAdmin && (
              <RHFSelect
                sx={{ width: '100%' }}
                name="clinicId"
                label={t('users.form.clinic')}
                InputLabelProps={{ shrink: true }}
                options={clinicOptions}
                noSearch={true}
              />
            )}
          </Stack>
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={6} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('common.cancel')}
          </Button>
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {data ? t('common.save_changes') : t('users.form.add_new_user_btn')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default UserCreateEditPopup;

UserCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
