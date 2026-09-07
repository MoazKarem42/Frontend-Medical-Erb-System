// import from mui
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
// import from components
import Iconify from 'src/components/iconify';
import ViewToggle from 'src/components/view-toggle';
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import SortBtn from '@/components/shared/sort-btn';
import { useSettingsContext } from 'src/components/settings';
import { useTranslate } from 'src/locales';
import { USER_SORT_VALUES } from '@/utils';

import UsersGridView from './view/users-grid-view';
import UsersListView from './view/users-list-view';
import UsersPopups from './users-popup';
import UsersConfirmDialogs from './user-confirm-dialog';
import { useUsersView } from './hooks/use-users-view';

// ----------------------------------------------------------------------

export default function UsersView() {
  const { t } = useTranslate();
  const settings = useSettingsContext();
  const {
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    sort,
    setSort,
    modal,
    confirm,
    loading,
    haveAddUserAccess,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deactivateUserHandler,
    deleteUserHandler,
    reactivateUserHandler,
  } = useUsersView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <PageHeader
        title={t('users.title')}
        rightSection={
          <>
            <ViewToggle view={view} setView={setView} />
            {haveAddUserAccess && (
              <Button variant="contained" onClick={() => openModal('edit')}>
                <Iconify icon="line-md:plus" width={13} />
                {t('users.new_user')}
              </Button>
            )}
          </>
        }
      />

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'system.greyLight' }} />

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('users.search_placeholder')}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />

        <Stack direction="row" gap={1}>
          <SortBtn
            label={t('users.sort_by')}
            value={sort.by}
            onChange={(e) => setSort((s) => ({ ...s, by: e.target.value }))}
          >
            {USER_SORT_VALUES?.map(({ value }) => (
              <MenuItem key={value} value={value}>
                {t(`users.sort.${value || 'none'}`)}
              </MenuItem>
            ))}
          </SortBtn>

          {sort.by && (
            <SortBtn
              label={t('users.direction')}
              value={sort.dir}
              onChange={(e) => setSort((s) => ({ ...s, dir: e.target.value }))}
            >
              <MenuItem value="asc">{t('users.ascending')}</MenuItem>
              <MenuItem value="desc">{t('users.descending')}</MenuItem>
            </SortBtn>
          )}
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <UsersListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          onEdit={(user) => openModal('edit', user)}
          onViewDetails={(user) => openModal('details', user)}
          onPassword={(user) => openModal('password', user)}
          onPermissions={(user) => openModal('permissions', user)}
          onAssignToGroup={(user) => openModal('assign-groups', user)}
          onDeactivate={(user) => openConfirm('deactivate', user)}
          onDelete={(user) => openConfirm('delete', user)}
          onReactivate={reactivateUserHandler}
        />
      ) : (
        <UsersGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          onEdit={(user) => openModal('edit', user)}
          onViewDetails={(user) => openModal('details', user)}
          onPassword={(user) => openModal('password', user)}
          onPermissions={(user) => openModal('permissions', user)}
          onAssignToGroup={(user) => openModal('assign-groups', user)}
          onDeactivate={(user) => openConfirm('deactivate', user)}
          onDelete={(user) => openConfirm('delete', user)}
          onReactivate={reactivateUserHandler}
        />
      )}

      {/* Modals */}
      <UsersPopups
        modal={modal}
        closeModal={closeModal}
        onEdit={(user) => openModal('edit', user)}
      />

      {/* Confirm Dialogs */}
      <UsersConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteUserHandler}
        onDeactivate={deactivateUserHandler}
        onReactivate={reactivateUserHandler}
      />
    </Container>
  );
}
