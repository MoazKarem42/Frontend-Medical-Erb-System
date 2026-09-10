import dayjs from 'dayjs';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';
import PopupModal from 'src/components/base-popup-modal/popup-modal';

export default function PatientDetailsInfoPopup({ handleClose, open, data = {} }) {
  const { t } = useTranslate();
  const {
    name,
    branch,
    phone,
    email,
    gender,
    dateOfBirth,
    maritalStatus,
    nationalId,
    address,
    notes,
    photo,
    createdBy,
    createdAt,
    updatedAt,
  } = data;

  const branchName = typeof branch === 'object' && branch !== null ? branch.name : branch || '-';
  const createdByName =
    typeof createdBy === 'object' && createdBy !== null ? createdBy.name : createdBy || '-';

  const age = dateOfBirth && dayjs(dateOfBirth).isValid()
    ? `${dayjs().diff(dayjs(dateOfBirth), 'year')} y/o`
    : '-';

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  return (
    <PopupModal
      width="large"
      title={t('patients.details.title') || 'Patient Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={2.5}>
        {/* Header Section with Photo/Avatar */}
        <Stack spacing={2} direction="row" alignItems="center">
          <Avatar
            src={typeof photo === 'string' ? photo : undefined}
            alt={name}
            sx={{
              width: 64,
              height: 64,
              borderRadius: 2,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
            }}
          >
            <Iconify icon="solar:users-group-rounded-bold" width={32} />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6">{name || 'N/A'}</Typography>
            <Typography variant="body2" color="text.secondary">
              {branchName} {age !== '-' && `• ${age}`}
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Detailed Information List */}
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.branch') || 'Branch'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {branchName}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.phone') || 'Phone'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {phone || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.email') || 'Email'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {email || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.gender') || 'Gender'}:
            </Typography>
            <Typography variant="body2" fontWeight={500} sx={{ textTransform: 'capitalize' }}>
              {gender ? t(`patients.gender.${gender}`) || gender : '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.marital_status') || 'Marital Status'}:
            </Typography>
            <Typography variant="body2" fontWeight={500} sx={{ textTransform: 'capitalize' }}>
              {maritalStatus ? t(`patients.marital_status.${maritalStatus}`) || maritalStatus : '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.date_of_birth') || 'Date of Birth'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {dateOfBirth ? `${new Date(dateOfBirth).toLocaleDateString()} (${age})` : '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.national_id') || 'National ID'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {nationalId || '-'}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.address') || 'Address'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {address || '-'}
            </Typography>
          </Stack>

          {notes && (
            <Stack spacing={0.5}>
              <Typography variant="body2" color="text.secondary">
                {t('patients.details.notes') || 'Notes'}:
              </Typography>
              <Typography variant="body2" sx={{ bgcolor: 'background.neutral', p: 1.5, borderRadius: 1 }}>
                {notes}
              </Typography>
            </Stack>
          )}

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.created_by') || 'Created By'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {createdByName}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.created_at') || 'Created At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Stack>

          <Stack direction="row" justifyContent="space-between" mb={3}>
            <Typography variant="body2" color="text.secondary">
              {t('patients.details.updated_at') || 'Updated At'}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(updatedAt)}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

PatientDetailsInfoPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
