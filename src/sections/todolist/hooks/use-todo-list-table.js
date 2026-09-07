// Import from React & i18n
import { useEffect } from 'react';
import i18next from 'i18next';

// Import from MUI
import { useTheme } from '@mui/material';

// Import from Components
import { useTable } from 'src/components/table';

// Import from Services
import { useGetAllToDoList } from '@/services/to-do-list/queries';
import { useTranslate } from '@/locales';

export const useToDoListTableView = ({ filters, debouncedSearchValue, sortBy, view }) => {
  const theme = useTheme();

  const { t } = useTranslate();

  const TABLE_HEAD = [
    { id: 'title', label: t('todo_list.table.title'), width: 250 },
    { id: 'assigned_to', label: t('todo_list.table.assigned_to'), width: 198 },
    { id: 'priority', label: t('todo_list.table.priority'), width: 150 },
    { id: 'start_date', label: t('todo_list.table.start_date'), width: 181 },
    { id: 'due_date', label: t('todo_list.table.due_date'), width: 181 },
    { id: 'status', label: t('todo_list.table.status'), width: 230 },
    { id: '', width: 88 },
  ];

  const {
    dense,
    order,
    page,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    setPaginationData,
    tableData,
    setTableData,
  } = useTable({
    defaultOrderBy: 'username',
  });

  const denseHeight = dense ? 60 : 80;

  const { isLoading, data: toDoListData } = useGetAllToDoList(i18next.language, view === 'list', {
    key: 'all-to-do-list',
    page,
    page_size: rowsPerPage,
    sort_by: sortBy,
    search: debouncedSearchValue,
    ...filters,
  });

  useEffect(() => {
    if (toDoListData) {
      setPaginationData({
        count: toDoListData?.count,
        previous: toDoListData?.previous,
        total_pages: toDoListData?.total_pages,
        next: toDoListData?.next,
      });
    }

    if (toDoListData?.results?.length > 0) {
      setTableData(toDoListData?.results);
    } else {
      setTableData([]);
    }
  }, [toDoListData?.results]);

  return {
    TABLE_HEAD,
    theme,
    dense,
    order,
    page,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    tableData,
    denseHeight,
    isLoading,
  };
};
