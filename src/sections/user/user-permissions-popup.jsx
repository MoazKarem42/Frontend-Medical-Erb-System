// MUI
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { LoadingButton } from '@mui/lab';
import { RichTreeView } from '@mui/x-tree-view/RichTreeView';
// components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import LoaderOverlay from 'src/components/shared/LoaderOverlay';
import FormProvider from 'src/components/hook-form';
// shared / config / hooks
import { permissionBoxStyle } from '@/shared';
import SearchField from '@/components/shared/search-field';
import useUserPermissionsPopup from './hooks/use-permissions-popup';

const UserPermissionsPopup = (props) => {
  const { handleClose, open, data } = props;

  const {
    t,
    actionLoading,
    isPermissionsCategorizedLoading,
    selectedItems,
    selectAll,
    searchPermissionTerm,
    setSearchPermissionTerm,
    expandedItems,
    setExpandedItems,
    filteredTreeItems,
    methods,
    errors,
    handleSelectAll,
    handleItemSelection,
    onSubmit,
  } = useUserPermissionsPopup({ open, data, handleClose });

  return (
    <>
      <PopupModal
        width="large"
        title={t('users.permissions.title')}
        handleClose={handleClose}
        open={open}
      >
        {actionLoading && <LoaderOverlay />}

        {/* All Permissions List */}
        <>
          <Typography variant="h6" sx={{ mb: 2 }}>
            {t('users.permissions.list_permissions')}
          </Typography>
          {/* Search Input for Permissions */}
          <SearchField
            searchValue={searchPermissionTerm}
            onSearchChange={(e) => setSearchPermissionTerm(e.target.value)}
            placeholder={t('users.permissions.search_placeholder')}
            sx={{ mb: 4 }}
          />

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
            <FormProvider methods={methods} onSubmit={onSubmit}>
              <Box sx={permissionBoxStyle}>
                <FormControlLabel
                  control={<Checkbox checked={selectAll} onChange={handleSelectAll} />}
                  label={t('users.permissions.all_permissions')}
                />
                <Box
                  sx={{
                    maxHeight: '400px',
                    overflowY: 'auto',
                  }}
                >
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
                </Box>
              </Box>

              {errors.permissions && (
                <Typography variant="caption" color="error" sx={{ mt: 1 }}>
                  {errors.permissions.message}
                </Typography>
              )}

              {/* Buttons */}
              <Stack direction="row" gap={2} my={3} pt={6} justifyContent="end">
                <Button onClick={handleClose} variant="outlined" type="button" sx={{}}>
                  {t('common.cancel')}
                </Button>
                <LoadingButton
                  //  loading={loading}
                  variant="contained"
                  sx={{ py: 1.25 }}
                  type="submit"
                >
                  {t('common.save')}
                </LoadingButton>
              </Stack>
            </FormProvider>
          )}
        </>
      </PopupModal>
    </>
  );
};

export default UserPermissionsPopup;
