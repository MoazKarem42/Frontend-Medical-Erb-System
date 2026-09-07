import { PaginationItem } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import Pagination from '@mui/material/Pagination';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';

import { useTranslate } from '@/locales';

import { mainCardStyle } from '../../shared';
import Iconify from '../iconify';

export default function TablePaginationCustomV2({
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  rowsPerPageOptions = [5, 10, 25],
  ...other
}) {
  const { t } = useTranslate();
  const totalPages = Math.ceil(count / rowsPerPage);

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{ p: 2 }}
      {...other}
    >
      {/* Left side: Show X Results */}
      <Stack direction="row" alignItems="center" spacing={1}>
        <Typography variant="body2" color='text.secondary'>{t('table_pagination.show')}</Typography>
        <Select
          size="small"
          value={rowsPerPage}
          onChange={onRowsPerPageChange}
          sx={{
            // '& .MuiSelect-select': {
            ...mainCardStyle
            // }
          }}
        >
          {rowsPerPageOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
        <Typography variant="body2" color='text.secondary'>{t('table_pagination.results')}</Typography>
      </Stack>

      {/* Right side: Pagination arrows + numbers */}
      <Pagination
        count={totalPages}
        page={page} // MUI Pagination is 1-based, TablePagination is 0-based
        onChange={(event, value) => onPageChange(event, value)}
        color="primary"
        shape="rounded"
        renderItem={(item) => (
          <PaginationItem
            slots={{
              previous: () => <Iconify icon="si:arrow-left-line" />,
              next: () => <Iconify icon="si:arrow-right-line" />,
            }}
            {...item}
          />
        )}
        sx={{
          '& .MuiButtonBase-root': {
            ...mainCardStyle,
          }
        }}
      />
    </Stack>
  );
}

TablePaginationCustomV2.propTypes = {
  count: PropTypes.number.isRequired,
  page: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  onRowsPerPageChange: PropTypes.func.isRequired,
  rowsPerPageOptions: PropTypes.arrayOf(PropTypes.number),
};
