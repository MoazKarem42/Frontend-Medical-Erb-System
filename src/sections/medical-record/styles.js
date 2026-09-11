import { mainCardStyle } from 'src/shared';

export const medicalRecordCardStyle = (theme) => ({
  ...mainCardStyle,
  p: 2,
  borderRadius: 2,
  transition: theme.transitions.create(['box-shadow', 'border-color'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': {
    boxShadow: theme.customShadows.z8,
  },
});

export const attachmentCardStyle = {
  p: 1.5,
  borderRadius: 1,
  bgcolor: 'background.neutral',
  border: '1px solid',
  borderColor: 'divider',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
};
