// Third-party
import PropTypes from 'prop-types';
import dayjs from 'dayjs';

// MUI
import LoadingButton from '@mui/lab/LoadingButton';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Utils
import { getAppointmentStatus } from '@/utils';

// Components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFSelect } from 'src/components/hook-form';
import RHFDate from '@/components/hook-form/rfh-input-date';

// Hooks
import { useAppointmentFilterPopup } from './hooks/use-appointment-filter-popup';

// Local
import {
  appointmentFilterClearAllSx,
  appointmentPopupFooterSx,
  appointmentPopupSubmitButtonSx,
  appointmentCreateEditPopupStyles,
} from './styles';
import { useTranslate } from '@/locales';

const AppointmentFilterPopup = (props) => {
  const { handleClose, open, data, onFiltersChange, handleClearFilters } = props;

  const {
    loading,
    methods,
    onSubmit,
    control,
    values,
    handleDueDateChange,
    handleClearAllClick,
    allLeadsList,
    leadsSearchTerm,
    setLeadsSearchTerm,
    handleLoadMoreLeads,
    LeadsData,
    haveLeadsAccess,
    allAssigneesList,
    assigneeSearchTerm,
    setAssigneeSearchTerm,
    handleLoadMoreAssignees,
    assigneesData,
    haveAssigneesAccess,
    allBranchesList,
    searchBranchTerm,
    setSearchBranchTerm,
    handleLoadMoreBranches,
    branchesData,
    haveBranchesAccess,
  } = useAppointmentFilterPopup({
    data,
    onFiltersChange,
    handleClearFilters,
    handleClose,
  });

  const { t } = useTranslate();
  const APPOINTMENTS_STATUSES_OPTIONS = getAppointmentStatus(t);

  return (
    <PopupModal
      width="large"
      title={t('appointments.appointment_filter_popup.title')}
      handleClose={handleClose}
      open={open}
      replacedWithCloseBtn={
        <Typography
          onClick={handleClearAllClick}
          color="error.main"
          variant="body2"
          sx={appointmentFilterClearAllSx}
        >
          {t('appointments.appointment_filter_popup.buttons.clear_all')}
        </Typography>
      }
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack flexDirection="column" spacing={1.5}>
          <Stack flexDirection="row" width="100%" alignItems="start" spacing={2}>
            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="lead_id"
              label={t('appointments.appointment_filter_popup.fields.lead.label')}
              placeholder={t('appointments.appointment_filter_popup.fields.lead.placeholder')}
              freeSolo
              options={
                allLeadsList?.map((lead) => ({
                  value: lead.id,
                  label: lead.lead_full_name,
                })) || []
              }
              searchFromApi
              searchTerm={leadsSearchTerm}
              onSearchChange={setLeadsSearchTerm}
              infiniteScroll
              onLoadMore={handleLoadMoreLeads}
              hasMore={Boolean(LeadsData?.next)}
              disabled={!haveLeadsAccess}
            />

            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="assignee_id"
              label={t('appointments.appointment_filter_popup.fields.assignee.label')}
              placeholder={t('appointments.appointment_filter_popup.fields.assignee.placeholder')}
              freeSolo
              options={
                allAssigneesList?.map((assignee) => ({
                  value: assignee.id,
                  label: assignee.name,
                })) || []
              }
              searchFromApi
              searchTerm={assigneeSearchTerm}
              onSearchChange={setAssigneeSearchTerm}
              infiniteScroll
              onLoadMore={handleLoadMoreAssignees}
              hasMore={Boolean(assigneesData?.next)}
              disabled={!haveAssigneesAccess}
            />
          </Stack>

          <Stack flexDirection="row" width="100%" alignItems="end" spacing={2}>
            <RHFDate
              control={control}
              name="date"
              size="small"
              selected={
                values?.date && dayjs(values.date).isValid() ? dayjs(values.date).toDate() : null
              }
              id="Date To"
              timeIntervals={30}
              dateFormat="yyyy-MM-dd"
              handleDateChange={handleDueDateChange}
              label={t('appointments.appointment_filter_popup.fields.date.label')}
              // showInCenter
            />

            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="branch_id"
              label={t('appointments.appointment_filter_popup.fields.branch.label')}
              placeholder={t('appointments.appointment_filter_popup.fields.branch.placeholder')}
              InputLabelProps={{ shrink: true }}
              options={
                allBranchesList?.map((branch) => ({ value: branch.id, label: branch.name })) || []
              }
              searchFromApi
              searchTerm={searchBranchTerm}
              onSearchChange={setSearchBranchTerm}
              infiniteScroll
              onLoadMore={handleLoadMoreBranches}
              hasMore={Boolean(branchesData?.next)}
              disabled={!haveBranchesAccess}
            />
          </Stack>

          <Stack flexDirection="row" width="100%" alignItems="end" spacing={2}>
            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="status"
              label={t('appointments.appointment_filter_popup.fields.status.label')}
              placeholder={t('appointments.appointment_filter_popup.fields.status.placeholder')}
              options={APPOINTMENTS_STATUSES_OPTIONS}
            />
          </Stack>
        </Stack>

        <Stack sx={appointmentPopupFooterSx}>
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('appointments.appointment_filter_popup.buttons.cancel')}
          </Button>
          <LoadingButton
            loading={loading}
            variant="contained"
            sx={appointmentPopupSubmitButtonSx}
            type="submit"
          >
            {t('appointments.appointment_filter_popup.buttons.filter')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default AppointmentFilterPopup;

AppointmentFilterPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
