// from mui
import { LoadingButton } from '@mui/lab';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { RichTreeView } from '@mui/x-tree-view/RichTreeView';

// from components or constants
import PropTypes from 'prop-types';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFMultiSelect, RHFTextField } from 'src/components/hook-form';
import { RHFSelect } from 'src/components/hook-form/rhf-select';
import Iconify from 'src/components/iconify';
import SearchField from '@/components/shared/search-field';
import { permissionBoxStyle } from '@/shared';

// from hooks
import useUserCreateEditPopup from './hooks/use-create-edit-user';

const UserCreateEditPopup = (props) => {
  const { handleClose, open, data, groupsOnly } = props;

  const {
    t,
    loading,
    password,
    selectedItems,
    selectAll,
    searchPermissionTerm,
    setSearchPermissionTerm,
    expandedItems,
    setExpandedItems,
    allGroupsList,
    searchTerm,
    setSearchTerm,
    havePermissionsAccess,
    haveGroupsAccess,
    groupsData,
    isPermissionsCategorizedLoading,
    filteredTreeItems,
    handleLoadMore,
    methods,
    genderOptions,
    errors,
    handleSelectAll,
    handleItemSelection,
    onSubmit,
  } = useUserCreateEditPopup({ handleClose, open, data, groupsOnly });

  return (
    <PopupModal
      width="large"
      title={
        groupsOnly
          ? t('users.form.assign_to_groups_title')
          : data
            ? t('users.form.edit_user')
            : t('users.form.add_new_user')
      }
      handleClose={handleClose}
      open={open}
    >
      {/* Main Details */}
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3}>
          {!groupsOnly && (
            <>
              <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
                <RHFTextField name="full_name" label={t('users.form.full_name')} />
                <RHFTextField name="username" label={t('users.form.username')} />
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
                <RHFSelect
                  sx={{ width: '100%' }}
                  name="gender"
                  label={t('users.form.gender')}
                  InputLabelProps={{ shrink: true }}
                  options={genderOptions}
                  noSearch={true}
                />
              </Stack>
            </>
          )}

          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            {haveGroupsAccess && (
              <RHFMultiSelect
                sx={{ width: '100%' }}
                // native
                name="groups"
                label={t('users.form.assign_to_groups')}
                placeholder=""
                InputLabelProps={{ shrink: true }}
                options={allGroupsList?.map((type) => ({ value: type.id, label: type.name })) || []}
                checkbox
                chip
                searchFromApi={true}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                infiniteScroll={true}
                onLoadMore={handleLoadMore}
                hasMore={groupsData?.next}
              />
            )}
          </Stack>

          {/* Show Permissions only if the user is not editing and the user has permissions access */}
          {!data?.username && havePermissionsAccess && (
            <>
              <SearchField
                searchValue={searchPermissionTerm}
                onSearchChange={(e) => setSearchPermissionTerm(e.target.value)}
                placeholder={t('users.permissions.search_placeholder')}
                sx={{ mb: 1 }}
              />
              <Box sx={permissionBoxStyle}>
                {/* Not show the select all checkbox if there are no permissions available or user start searching for permissions */}
                {!searchPermissionTerm.trim() &&
                  (filteredTreeItems.length > 0 || filteredTreeItems.length === 0) && (
                    <FormControlLabel
                      control={<Checkbox checked={selectAll} onChange={handleSelectAll} />}
                      label={t('users.permissions.all_permissions')}
                    />
                  )}
                <Box
                  sx={{
                    maxHeight: '400px',
                    overflowY: 'auto',
                  }}
                >
                  {isPermissionsCategorizedLoading ? (
                    <Typography variant="body2" color="text.secondary">
                      {t('users.permissions.loading')}
                    </Typography>
                  ) : !filteredTreeItems || filteredTreeItems.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                      {searchPermissionTerm.trim()
                        ? t('users.permissions.no_search_results')
                        : t('users.permissions.no_available')}
                    </Typography>
                  ) : (
                    <RichTreeView
                      multiSelect
                      checkboxSelection
                      items={filteredTreeItems}
                      selectedItems={selectedItems}
                      onSelectedItemsChange={handleItemSelection}
                      expandedItems={expandedItems}
                      onExpandedItemsChange={(event, itemIds) => setExpandedItems(itemIds)}
                      selectionPropagation={{ descendants: true, parents: true }}
                    />
                  )}
                </Box>
                {errors.permissions && (
                  <Typography variant="caption" color="error" sx={{ mt: 1 }}>
                    {errors.permissions.message}
                  </Typography>
                )}
              </Box>
            </>
          )}
        </Stack>

        <Stack direction="row" gap={2} my={3} pt={6} justifyContent="end">
          <Button onClick={handleClose} variant="outlined" type="button" sx={{}}>
            {t('common.cancel')}
          </Button>
          <LoadingButton loading={loading} variant="contained" sx={{ py: 1.25 }} type="submit">
            {groupsOnly
              ? t('users.form.update_groups')
              : data
                ? t('common.save_changes')
                : t('users.form.add_new_user_btn')}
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
  groupsOnly: PropTypes.bool,
};
