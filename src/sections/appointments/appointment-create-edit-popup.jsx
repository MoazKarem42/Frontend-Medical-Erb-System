// Third-party
import PropTypes from 'prop-types';
import dayjs from 'dayjs';

// MUI
import LoadingButton from '@mui/lab/LoadingButton';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Utils
import {
  Appointment_MODE,
  DURATION_OPTIONS,
  HOW_DID_YOU_KNOW_ABOUT,
  getVisitTypeOptions,
} from '@/utils';

// Components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField, RHFSelect } from 'src/components/hook-form';
import RHFDate from '@/components/hook-form/rfh-input-date';

// Hooks
import { useAppointmentCreateEditPopup } from './hooks/use-appointment-create-edit-popup';

// Local
import {
  appointmentCreateEditPopupStyles,
  appointmentPopupFooterSx,
  appointmentPopupSubmitButtonSx,
} from './styles';
import { useTranslate } from '@/locales';

const AppointmentCreateEditPopup = (props) => {
  const { handleClose, open, data, leadId, isAppointmentPage = false } = props;

  const {
    loading,
    methods,
    onSubmit,
    control,
    values,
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
    searchTerm,
    setSearchTerm,
    handleLoadMoreBranches,
    branchesData,
    haveBranchesAccess,
    handleStartDateChange,
    handleAssigneeRequiredClick,
    minDate,
    filterDate,
    getAvailableTimeSlots,
  } = useAppointmentCreateEditPopup({
    handleClose,
    data,
    leadId,
    isAppointmentPage,
  });

  const { t } = useTranslate();
  const visitTypeOptions = getVisitTypeOptions(t);

  return (
    <PopupModal
      width="large"
      title={
        data
          ? t('appointments.appointment_create_edit_popup.title_edit')
          : t('appointments.appointment_create_edit_popup.title_create')
      }
      handleClose={handleClose}
      open={open}
    >
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack flexDirection="column" spacing={1.5}>
          {isAppointmentPage && (
            <Stack flexDirection="row" width="100%" alignItems="start" spacing={2}>
              <RHFSelect
                sx={appointmentCreateEditPopupStyles.fullWidthField}
                name="lead"
                label={t('appointments.appointment_create_edit_popup.fields.lead.label')}
                placeholder={t(
                  'appointments.appointment_create_edit_popup.fields.lead.placeholder'
                )}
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
            </Stack>
          )}

          <Stack flexDirection="row" width="100%" alignItems="start" spacing={2}>
            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="assignee"
              label={t('appointments.appointment_create_edit_popup.fields.assignee.label')}
              placeholder={t(
                'appointments.appointment_create_edit_popup.fields.assignee.placeholder'
              )}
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

          <Stack flexDirection="row" width="100%" alignItems="start" spacing={2}>
            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="visit_type"
              label={t('appointments.appointment_create_edit_popup.fields.visit_type.label')}
              placeholder={t(
                'appointments.appointment_create_edit_popup.fields.visit_type.placeholder'
              )}
              InputLabelProps={{ shrink: true }}
              options={visitTypeOptions}
              noSearch
            />

            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="how_about_us"
              label={t('appointments.appointment_create_edit_popup.fields.how_about_us.label')}
              placeholder={t(
                'appointments.appointment_create_edit_popup.fields.how_about_us.placeholder'
              )}
              InputLabelProps={{ shrink: true }}
              options={HOW_DID_YOU_KNOW_ABOUT}
              noSearch
            />
          </Stack>

          <Stack flexDirection="row" width="100%" alignItems="start" spacing={2}>
            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="appointment_mode"
              label={t('appointments.appointment_create_edit_popup.fields.appointment_mode.label')}
              placeholder={t(
                'appointments.appointment_create_edit_popup.fields.appointment_mode.placeholder'
              )}
              InputLabelProps={{ shrink: true }}
              options={Appointment_MODE}
              noSearch
            />

            <RHFSelect
              sx={appointmentCreateEditPopupStyles.fullWidthField}
              name="branch"
              label={t('appointments.appointment_create_edit_popup.fields.branch.label')}
              placeholder={t(
                'appointments.appointment_create_edit_popup.fields.branch.placeholder'
              )}
              freeSolo
              options={
                allBranchesList?.map((branch) => ({ value: branch.id, label: branch.name })) || []
              }
              searchFromApi
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              infiniteScroll
              onLoadMore={handleLoadMoreBranches}
              hasMore={Boolean(branchesData?.next)}
              disabled={!haveBranchesAccess}
            />
          </Stack>
        </Stack>

        <Typography
          variant="body1"
          fontWeight={700}
          sx={appointmentCreateEditPopupStyles.sectionTitle}
        >
          {t('appointments.appointment_create_edit_popup.section.appointment_schedule')}
        </Typography>

        <Box sx={appointmentCreateEditPopupStyles.scheduleSection}>
          <Stack flexDirection="row" width="100%" alignItems="end" spacing={2}>
            <Box
              sx={appointmentCreateEditPopupStyles.halfWidthField}
              onClick={handleAssigneeRequiredClick}
            >
              <RHFDate
                control={control}
                name="start_time"
                selected={
                  values?.start_time && dayjs(values.start_time).isValid()
                    ? dayjs(values.start_time).toDate()
                    : null
                }
                onChange={(date) => handleStartDateChange(date)}
                id="start_time"
                minDate={minDate}
                showTimeSelect
                showTimeSelectOnly={false}
                timeIntervals={15}
                timeFormat="HH:mm"
                dateFormat="yyyy-MM-dd HH:mm"
                placeholderText={t(
                  'appointments.appointment_create_edit_popup.fields.start_time.placeholder'
                )}
                filterDate={filterDate}
                filterTime={getAvailableTimeSlots}
                label={t('appointments.appointment_create_edit_popup.fields.start_time.label')}
                isAvailableTime
                removeDisableTime
              />
            </Box>
            <Box sx={appointmentCreateEditPopupStyles.halfWidthField}>
              <RHFSelect
                sx={appointmentCreateEditPopupStyles.fullWidthField}
                name="duration"
                label={t('appointments.appointment_create_edit_popup.fields.duration.label')}
                placeholder={t(
                  'appointments.appointment_create_edit_popup.fields.duration.placeholder'
                )}
                InputLabelProps={{ shrink: true }}
                options={DURATION_OPTIONS}
                noSearch
              />
            </Box>
          </Stack>
        </Box>

        <RHFTextField
          name="reason_for_visit"
          label={t('appointments.appointment_create_edit_popup.fields.reason_for_visit.label')}
          type="textarea"
          multiline
          maxRows={6}
          minRows={4}
        />

        <Stack sx={appointmentPopupFooterSx}>
          <Button onClick={handleClose} variant="outlined" type="button">
            {t('appointments.appointment_create_edit_popup.buttons.cancel')}
          </Button>
          <LoadingButton
            loading={loading}
            variant="contained"
            sx={appointmentPopupSubmitButtonSx}
            type="submit"
          >
            {data
              ? t('appointments.appointment_create_edit_popup.buttons.save')
              : t('appointments.appointment_create_edit_popup.buttons.create')}
          </LoadingButton>
        </Stack>
      </FormProvider>
    </PopupModal>
  );
};

export default AppointmentCreateEditPopup;

AppointmentCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
