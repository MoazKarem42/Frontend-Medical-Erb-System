import { Button, useTheme } from '@mui/material';
import Iconify from '../iconify';
import { useTranslate } from '@/locales';

const FilterBtn = ({ label, onClick }) => {
  const { t } = useTranslate();
  const theme = useTheme();
  return (
    <>
      <Button
        onClick={onClick}
        variant="outlined"
        bgcolor={theme.palette.background.paper}
        borderColor={theme.palette.system.greyLight}
        sx={{
          gap: 0.5,
          boxShadow: theme.customShadows.primary,
        }}
      >
        <Iconify icon="line-md:filter" width={14} />
        {label ?? t('common.filter')}
      </Button>
    </>
  );
};

export default FilterBtn;
