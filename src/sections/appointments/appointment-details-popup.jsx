import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import { permissions } from '@/constants/permissions';
import { usePermission } from '@/hooks/use-permission';
import { formatDateTimeToText, formatTimeOnly } from '@/utils/dates';
import { useTranslate } from '@/locales';

function InfoRow({ label, value }) {
  return (
    <Stack direction="row" alignItems="center" gap={0.5}>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
      <Typography variant="body2">{value || '~'}</Typography>
    </Stack>
  );
}

export default function AppointmentDetailsPopup({ handleClose, open, data, onEditClicked }) {
  const {
    start_time,
    end_time,
    status,
    assignee,
    branch,
    appointment_mode,
    visit_type,
    complaints,
    remarks,
    how_about_us,
    lead,
    reason_for_visit,
    scheduled_by,
  } = data || {};

  const { haveAccess } = usePermission();
  const { t } = useTranslate();

  const canEditAppointment =
    haveAccess(permissions.appointments.change) && haveAccess(permissions.appointments.reschedule);

  const p = 'appointments.details_popup';

  return (
    <PopupModal
      open={open}
      handleClose={handleClose}
      headerSection={
        <Stack spacing={1}>
          <InfoRow
            label={t(`${p}.header.date_time_label`)}
            value={`${formatDateTimeToText(start_time)} to ${formatTimeOnly(end_time)}`}
          />
          <InfoRow label={t(`${p}.header.status_label`)} value={status} />
        </Stack>
      }
    >
      {/* Appointment Info */}
      <Section title={t(`${p}.sections.appointment_information.title`)}>
        <InfoRow
          label={t(`${p}.sections.appointment_information.scheduled_by`)}
          value={scheduled_by?.username}
        />
        <InfoRow
          label={t(`${p}.sections.appointment_information.assignee`)}
          value={assignee?.name}
        />
        <InfoRow label={t(`${p}.sections.appointment_information.branch`)} value={branch?.name} />
        <InfoRow label={t(`${p}.sections.appointment_information.mode`)} value={appointment_mode} />
        <InfoRow label={t(`${p}.sections.appointment_information.visit_type`)} value={visit_type} />
      </Section>

      {/* Visit Details */}
      <Section title={t(`${p}.sections.visit_details.title`)}>
        <InfoRow label={t(`${p}.sections.visit_details.reason`)} value={reason_for_visit} />
        <InfoRow label={t(`${p}.sections.visit_details.complaints`)} value={complaints} />
        <InfoRow label={t(`${p}.sections.visit_details.remarks`)} value={remarks} />
      </Section>

      {/* Lead Info */}
      <Section title={t(`${p}.sections.lead_information.title`)}>
        <InfoRow
          label={t(`${p}.sections.lead_information.lead_name`)}
          value={lead?.lead_full_name}
        />
        <InfoRow label={t(`${p}.sections.lead_information.how_about_us`)} value={how_about_us} />
      </Section>

      <Stack alignItems="center" direction="row" gap={2} my={3} pt={6} justifyContent="end">
        <Button onClick={handleClose} variant="outlined">
          {t(`${p}.buttons.cancel`)}
        </Button>

        {canEditAppointment && (
          <Button variant="contained" onClick={() => onEditClicked(data)}>
            {t(`${p}.buttons.edit`)}
          </Button>
        )}
      </Stack>
    </PopupModal>
  );
}

function Section({ title, children }) {
  return (
    <Stack spacing={1} mb={4}>
      <Typography variant="subtitle1" sx={{ fontWeight: 'fontWeightBold' }}>
        {title}
      </Typography>
      {children}
    </Stack>
  );
}

AppointmentDetailsPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  onEditClicked: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
