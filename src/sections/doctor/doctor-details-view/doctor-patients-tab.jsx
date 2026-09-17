import PropTypes from 'prop-types';
import i18next from 'i18next';
import { useMemo, useState, useEffect } from 'react';

import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';
import TableContainer from '@mui/material/TableContainer';

import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';
import { useDebounce } from 'src/hooks/use-debounce';
import { useGetAllPatients } from 'src/services/patient/queries';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import SearchField from 'src/components/shared/search-field';
import {
  TableNoData,
  TableSkeleton,
  TableHeadCustom,
  TablePaginationCustomV2,
} from 'src/components/table';

// ----------------------------------------------------------------------

export default function DoctorPatientsTab({ doctorId, onTotalCountChange }) {
  const { t } = useTranslate();

  const [searchValue, setSearchValue] = useState('');
  const debouncedSearchValue = useDebounce(searchValue, 400);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('patients.table.patient') || 'Patient Name', width: 220 },
      { id: 'branch', label: t('patients.table.branch') || 'Branch', width: 160 },
      { id: 'phone', label: t('patients.table.phone') || 'Phone', width: 140 },
      { id: 'email', label: t('patients.table.email') || 'Email', width: 180 },
      { id: 'gender', label: t('patients.table.gender') || 'Gender', width: 110 },
      { id: 'nationalId', label: t('patients.table.national_id') || 'National ID', width: 140 },
      { id: 'createdAt', label: t('common.created_at') || 'Created Date', width: 130 },
    ],
    [t]
  );

  const {
    dense,
    page,
    setPage,
    rowsPerPage,
    onChangePage,
    onChangeRowsPerPage,
  } = useTable({
    defaultDense: false,
  });

  // Reset to page 1 on search change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearchValue, setPage]);

  // Fetch patients assigned to this doctor
  const queryParams = useMemo(() => {
    const params = {
      doctor: doctorId,
      page,
      limit: rowsPerPage,
    };
    if (debouncedSearchValue.trim()) {
      params.search = debouncedSearchValue.trim();
    }
    return params;
  }, [doctorId, page, rowsPerPage, debouncedSearchValue]);

  const { data: patientsResponse, isLoading } = useGetAllPatients(
    i18next.language,
    Boolean(doctorId),
    queryParams
  );

  const patients = useMemo(() => {
    const list = patientsResponse?.data?.data || patientsResponse?.data || [];
    return Array.isArray(list) ? list : [];
  }, [patientsResponse]);

  const totalCount = useMemo(() => {
    return patientsResponse?.data?.meta?.total ?? patientsResponse?.data?.meta?.count ?? patients.length;
  }, [patientsResponse, patients.length]);

  // Notify parent of total count
  useEffect(() => {
    if (onTotalCountChange && totalCount !== undefined) {
      onTotalCountChange(totalCount);
    }
  }, [totalCount, onTotalCountChange]);

  const denseHeight = dense ? 52 : 72;

  return (
    <Card sx={{ p: { xs: 2, md: 2.5 } }}>
      {/* Search Header */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        justifyContent="space-between"
        spacing={2}
        mb={2.5}
      >
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('patients.search_placeholder') || 'Search patient name or phone...'}
          sx={{ width: { xs: '100%', sm: 320 } }}
        />

        <Typography variant="body2" color="text.secondary">
          {t('common.total') || 'Total'}:{' '}
          <Box component="span" fontWeight={700} color="text.primary">
            {totalCount}
          </Box>{' '}
          {t('patients.title') || 'Patients'}
        </Typography>
      </Stack>

      <TableContainer>
        <Scrollbar>
          <Table size={dense ? 'small' : 'medium'} sx={{ minWidth: 860 }}>
            <TableHeadCustom headLabel={TABLE_HEAD} />

            <TableBody>
              {isLoading ? (
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {patients.map((row) => {
                    const patientId = row._id || row.id;
                    const branchName =
                      typeof row.branch === 'object' && row.branch !== null
                        ? row.branch.name
                        : row.branch || '~';

                    return (
                      <TableRow key={patientId} hover>
                        {/* Name + Avatar */}
                        <TableCell>
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Avatar
                              src={typeof row.photo === 'string' ? row.photo : undefined}
                              alt={row.name}
                              sx={{
                                width: 36,
                                height: 36,
                                borderRadius: 1,
                                bgcolor: 'primary.lighter',
                                color: 'primary.main',
                                fontWeight: 700,
                                fontSize: 14,
                              }}
                            >
                              {row.name ? row.name.charAt(0).toUpperCase() : (
                                <Iconify icon="solar:users-group-rounded-bold" width={18} />
                              )}
                            </Avatar>

                            <Typography variant="subtitle2" fontWeight={600} noWrap>
                              {row.name || '~'}
                            </Typography>
                          </Stack>
                        </TableCell>

                        {/* Branch */}
                        <TableCell>{branchName}</TableCell>

                        {/* Phone */}
                        <TableCell>
                          {row.phone ? (
                            <Typography variant="body2" fontWeight={500}>
                              {row.phone}
                            </Typography>
                          ) : (
                            '~'
                          )}
                        </TableCell>

                        {/* Email */}
                        <TableCell>{row.email || '~'}</TableCell>

                        {/* Gender */}
                        <TableCell>
                          {row.gender ? (
                            <Chip
                              label={t(`patients.gender.${row.gender}`) || row.gender}
                              size="small"
                              variant="soft"
                              sx={{
                                textTransform: 'capitalize',
                                fontWeight: 600,
                                color: row.gender === 'male' ? 'info.main' : 'secondary.main',
                                bgcolor: row.gender === 'male' ? 'info.light' : 'secondary.light',
                              }}
                            />
                          ) : (
                            '~'
                          )}
                        </TableCell>

                        {/* National ID */}
                        <TableCell>{row.nationalId || '~'}</TableCell>

                        {/* Created Date */}
                        <TableCell>
                          {row.createdAt ? new Date(row.createdAt).toLocaleDateString() : '~'}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </>
              )}

              {/* تم إزالة TableEmptyRows لمنع ظهور المساحات الفارغة */}

              {patients.length === 0 && !isLoading && (
                <TableNoData notFound={patients.length === 0} />
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>

      {/* Pagination */}
      {!isLoading && totalCount > 0 && (
        <TablePaginationCustomV2
          count={totalCount}
          page={+page}
          rowsPerPage={rowsPerPage}
          onPageChange={onChangePage}
          onRowsPerPageChange={onChangeRowsPerPage}
        />
      )}
    </Card>
  );
}

DoctorPatientsTab.propTypes = {
  doctorId: PropTypes.string.isRequired,
  onTotalCountChange: PropTypes.func,
};