// import from mui
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
// import from components
import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';
import Image from 'src/components/image';
import { permissions } from '@/constants/permissions';
import { usePermission } from '@/hooks/use-permission';
import Status from 'src/components/status/Status';
import { useTranslate } from 'src/locales';
// style file
import {
  availabilityDayTitleStyle,
  availabilityGridStyle,
  availabilityTimeStyle,
  userImageStyle,
} from './styles';

// ----------------------------------------------------------------------

const DAYS = ['saturday', 'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday'];

function UserHeader({ avatar, username }) {
  return avatar ? (
    <Image src={avatar} sx={userImageStyle} />
  ) : (
    <Iconify icon="eva:person-fill" sx={userImageStyle} />
  );
}

function MainDetails({ name, username, gender, email, is_active, noStatus, isAssignee }) {
  const { t } = useTranslate();
  console.log(gender, 'gggg');

  const genderLabel =
    gender === 'm'
      ? t('users.gender.male')
      : gender === 'f'
        ? t('users.gender.female')
        : t('users.gender.unknown');

  const statusLabel = is_active ? t('users.status.activated') : t('users.status.deactivated');

  return (
    <>
      <Typography variant="h6"> {name || username || t('users.gender.unknown')}</Typography>

      <Typography variant="body2" color="textSecondary">
        {t('users.details.gender_label')} : {genderLabel}
      </Typography>

      <Stack
        direction={isAssignee ? 'column' : 'row'}
        alignItems={isAssignee ? 'start' : 'center'}
        spacing={1.5}
        mt={1}
      >
        {email && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={0.5}
            href={`mailto:${email}`}
            sx={{ textDecoration: 'none' }}
          >
            <Iconify icon="circum:calendar-date" width={15} />
            <Typography variant="body2" color="text.secondary">
              {email}
            </Typography>
          </Stack>
        )}
        {!noStatus && (
          <Status
            status={is_active ? 'Activated' : 'Deactivated'}
            labelStatus={statusLabel}
            sx={{ height: 24, px: 1 }}
          />
        )}
      </Stack>
    </>
  );
}

function AvailabilityGrid({ availabilities = [] }) {
  const { t } = useTranslate();

  return (
    <Box sx={availabilityGridStyle}>
      {DAYS.map((day) => {
        const daySlots = availabilities.filter((a) => a.weekday.toLowerCase() === day);

        return (
          <Stack key={day} spacing={1} alignItems="center">
            <Typography sx={availabilityDayTitleStyle}>{t(`users.details.days.${day}`)}</Typography>

            {daySlots.length ? (
              daySlots.map((slot, i) => (
                <Typography key={i} variant="body2" sx={availabilityTimeStyle}>
                  {slot.start_time} - {slot.end_time}
                </Typography>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                {t('users.gender.unknown')}
              </Typography>
            )}
          </Stack>
        );
      })}
    </Box>
  );
}

export default function UserDetailsInfoPopup({
  handleClose,
  open,
  data = {},
  onEdit,
  noStatus,
  isAssignee = false,
  isGroupsView
}) {
  const { t } = useTranslate();
  const {
    avatar,
    username,
    gender,
    email,
    is_active,
    availabilities,
    branches,
    departments,
    name,
  } = data;

  const { haveAccess } = usePermission();
  const haveEditAccess = haveAccess(permissions.users.edit);

  return (
    <PopupModal width="large" handleClose={handleClose} open={open}>
      <Stack spacing={2} direction="row">
        <UserHeader avatar={avatar} username={username} />

        <Box sx={{ flex: 1 }}>
          <MainDetails {...{ name, username, gender, email, is_active, noStatus, isAssignee }} />
          {isAssignee && (
            <>
              <Typography variant="body2" color="text.secondary">
                {t('users.details.branches_label')} :{' '}
                {branches?.length
                  ? branches.map((branch) => branch?.name).join(', ')
                  : t('users.gender.unknown')}
              </Typography>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {t('users.details.departments_label')} :{' '}
                {departments?.length
                  ? departments.map((department) => department?.name).join(', ')
                  : t('users.gender.unknown')}
              </Typography>
            </>
          )}
        </Box>
      </Stack>

      {isAssignee && (
        <>
          <Typography variant="h5" sx={{ my: 3 }}>
            {t('users.details.availability')}
          </Typography>
          <AvailabilityGrid availabilities={availabilities} />
        </>
      )}

      {!isAssignee && haveEditAccess &&  !isGroupsView && (
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          onClick={() => {
            handleClose();
            onEdit(data);
          }}
        >
          {t('users.actions.edit')}
        </Button>
      )}
    </PopupModal>
  );
}
