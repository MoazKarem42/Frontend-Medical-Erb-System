import ButtonBase from '@mui/material/ButtonBase';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

export default function LanguageSwitcher({ sx, size = 'medium', showLabel = true }) {
  const { i18n, onChangeLang } = useTranslate();
  const { t } = useTranslation();

  const isEn = i18n.language === 'en';
  const nextLang = isEn ? 'ar' : 'en';
  const label = t(isEn ? 'header.lang_ar' : 'header.lang_en');
  const tooltip = t(isEn ? 'header.lang_tooltip_ar' : 'header.lang_tooltip_en');

  const handleSwitch = () => {
    onChangeLang(nextLang);
  };

  const isSmall = size === 'small';
  const iconSize = isSmall ? 18 : 20;
  const padding = isSmall ? { py: 0.75, px: 1.25 } : { py: 1, px: 1.5 };

  return (
    <Tooltip title={tooltip} arrow placement="bottom">
      <ButtonBase
        onClick={handleSwitch}
        aria-label={tooltip}
        sx={{
          ...padding,
          borderRadius: 2,
          color: 'text.secondary',
          typography: 'body2',
          fontWeight: 500,
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),

          transition: (theme) =>
            theme.transitions.create(['color', 'background-color'], {
              duration: theme.transitions.duration.short,
            }),
          '&:hover': {
            color: 'text.primary',
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
          },
          '&:focus-visible': {
            outline: '2px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2,
          },
          ...sx,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={.5}>
          <Iconify
            icon="ph:globe-simple-bold"
            width={iconSize}
            sx={{ flexShrink: 0, opacity: 0.85 }}
          />
          {showLabel && (
            <Typography
              variant="body2"
              component="span"
              sx={{
                fontWeight: 500,
                minWidth: isEn ? 28 : 24,
                textAlign: 'center',
              }}
            >
              {label}
            </Typography>
          )}
        </Stack>
      </ButtonBase>
    </Tooltip>
  );
}

LanguageSwitcher.propTypes = {
  sx: PropTypes.object,
  size: PropTypes.oneOf(['small', 'medium']),
  showLabel: PropTypes.bool,
};
