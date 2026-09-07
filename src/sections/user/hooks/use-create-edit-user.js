import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import { setServerErrors } from 'src/helpers';
import { useBoolean } from 'src/hooks/use-boolean';

import { useSnackbar } from 'notistack';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { permissions } from '@/constants/permissions';
import { useDebounce } from '@/hooks/use-debounce';
import { usePermission } from '@/hooks/use-permission';
import { useGetAllGroups } from '@/services/groups/queries';
import { useGetAllPermissionsListCategorized } from '@/services/user/queries';
import i18next from 'i18next';
import UserApiEndpoints from 'src/services/user/api';
import { GENDER_OPTIONS } from 'src/utils';
import { queryClient } from 'src/utils/react-query';
import { useTranslate } from 'src/locales';

const DEFAULT_PAGINATION = {
  page: 1,
  page_size: 10,
};

export default function useUserCreateEditPopup({ handleClose, open, data, groupsOnly }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const password = useBoolean();
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [searchPermissionTerm, setSearchPermissionTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState([]);

  const [allGroupsList, setAllGroupsList] = useState([]);

  const [groupsPagination, setGroupsPagination] = useState({
    page: DEFAULT_PAGINATION.page,
    page_size: DEFAULT_PAGINATION.page_size,
  });

  const [searchTerm, setSearchTerm] = useState(null);

  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  const { haveAccess } = usePermission();
  const havePermissionsAccess = haveAccess(permissions.permissions.view);
  const haveGroupsAccess = haveAccess(permissions.groups.view);

  // Prevent Call In case the Page more than one and we have search value
  const queryEnabled =
    (groupsPagination.page === 1 && (debouncedSearchTerm || !debouncedSearchTerm)) ||
    (groupsPagination.page > 1 && !debouncedSearchTerm);

  const { isLoading: isAssigneeTypesLoading, data: groupsData } = useGetAllGroups(
    i18next.language,
    Boolean(queryEnabled && haveGroupsAccess),
    {
      key: 'assignee-types',
      page: groupsPagination.page,
      page_size: groupsPagination.page_size,
      q: debouncedSearchTerm,
    }
  );

  const { isLoading: isPermissionsCategorizedLoading, data: permissionsCategorizedList } =
    useGetAllPermissionsListCategorized(
      i18next.language,
      Boolean(!data?.username && havePermissionsAccess),
      {
        key: 'list-permissions-categorized',
        exclude_permissions_of_user_id: data?.id,
      }
    );

  // Transform categorized permissions into tree structure
  const treeItems = useMemo(() => {
    if (!permissionsCategorizedList) return [];

    // The structure has categories (create, read, update, delete, other) as top level
    // Each category contains app names, and each app contains permissions array
    const categories = ['create', 'read', 'update', 'delete', 'other'];
    const categoryLabels = {
      create: t('users.permissions.categories.create'),
      read: t('users.permissions.categories.read'),
      update: t('users.permissions.categories.update'),
      delete: t('users.permissions.categories.delete'),
      other: t('users.permissions.categories.other'),
    };

    return categories
      .map((category) => {
        const categoryData = permissionsCategorizedList[category];
        if (!categoryData || typeof categoryData !== 'object') {
          return null;
        }

        // Get all app names in this category
        const appNames = Object.keys(categoryData);
        const appChildren = appNames
          .map((appName) => {
            const permissions = categoryData[appName];
            // Ensure permissions is an array
            if (!Array.isArray(permissions) || permissions.length === 0) {
              return null;
            }

            return {
              id: `${category}-${appName}`,
              label: appName,
              children: permissions.map((perm) => ({
                id: `perm-${perm.id}`,
                label: perm.name,
                permissionId: perm.id,
                isAssigned: perm.is_assigned || false,
              })),
            };
          })
          .filter((app) => app !== null && app.children && app.children.length > 0);

        if (appChildren.length === 0) {
          return null;
        }

        return {
          id: category,
          label: categoryLabels[category] || category,
          children: appChildren,
        };
      })
      .filter((category) => category !== null && category.children && category.children.length > 0);
  }, [permissionsCategorizedList, t]);

  // Get all permission IDs from the tree (handles nested structure: category -> app -> permission)
  const getAllPermissionIds = useMemo(() => {
    const ids = [];
    treeItems.forEach((category) => {
      if (category.children) {
        category.children.forEach((app) => {
          if (app.children) {
            app.children.forEach((permission) => {
              if (permission.permissionId) {
                ids.push(permission.permissionId);
              }
            });
          }
        });
      }
    });
    return ids;
  }, [treeItems]);

  // Filter tree items based on search term (handles nested structure: category -> app -> permission)
  const filteredTreeItems = useMemo(() => {
    if (!searchPermissionTerm.trim()) {
      return treeItems;
    }
    const searchLower = searchPermissionTerm.toLowerCase().trim();
    return treeItems
      .map((category) => {
        const categoryMatches = category.label.toLowerCase().includes(searchLower);
        const filteredApps =
          category.children
            ?.map((app) => {
              const appMatches = app.label.toLowerCase().includes(searchLower);
              const filteredPermissions =
                app.children?.filter((permission) =>
                  permission.label.toLowerCase().includes(searchLower)
                ) || [];
              if (appMatches || filteredPermissions.length > 0) {
                return {
                  ...app,
                  children: appMatches ? app.children : filteredPermissions,
                };
              }
              return null;
            })
            .filter((app) => app !== null && app.children && app.children.length > 0) || [];
        if (categoryMatches || filteredApps.length > 0) {
          return {
            ...category,
            children: categoryMatches ? category.children : filteredApps,
          };
        }
        return null;
      })
      .filter((category) => category !== null && category.children && category.children.length > 0);
  }, [treeItems, searchPermissionTerm]);

  // Get all permission IDs from filtered tree (for select-all scope when searching)
  const getFilteredPermissionIds = useMemo(() => {
    const ids = [];
    filteredTreeItems.forEach((category) => {
      if (category.children) {
        category.children.forEach((app) => {
          if (app.children) {
            app.children.forEach((permission) => {
              if (permission.permissionId) {
                ids.push(permission.permissionId);
              }
            });
          }
        });
      }
    });
    return ids;
  }, [filteredTreeItems]);

  const handleLoadMore = () => {
    setGroupsPagination((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  useEffect(() => {
    const newGroups = groupsData?.results || [];
    // Avoid duplicates using Set
    setAllGroupsList((prevGroups) => {
      const ids = new Set(prevGroups.map((u) => u.id));
      const combined = [...prevGroups];

      newGroups.forEach((type) => {
        if (!ids.has(type.id)) {
          combined.push(type);
          ids.add(type.id);
        }
      });

      return combined;
    });
  }, [groupsData?.results]);

  const NewProductSchema = useMemo(
    () =>
      Yup.object().shape({
        ...(!groupsOnly && {
          email: Yup.string().required(t('common.email_required')).email(t('common.email_invalid')),
          ...(!data && {
            password: Yup.string()
              .required(t('common.required_field'))
              .min(8, t('common.password_min_length')),
          }),
          username: Yup.string().required(t('common.required_field')),
          gender: Yup.string().required(t('common.required_field')),
          full_name: Yup.string().required(t('common.required_field')),
        }),
      }),
    [groupsOnly, data, t]
  );

  const methods = useForm({
    resolver: yupResolver(NewProductSchema),
  });

  const genderOptions = useMemo(
    () =>
      GENDER_OPTIONS.map((opt) => ({
        ...opt,
        label: t(`users.gender.${opt.value === 'm' ? 'male' : 'female'}`),
      })),
    [t]
  );

  const {
    handleSubmit,
    control,
    register,
    reset,
    getValues,
    setValue,
    formState: { isSubmitting, errors },
    watch,
    setError,
  } = methods;
  const values = watch();

  // Reset form and selections when popup closes
  useEffect(() => {
    if (!open) {
      setSelectedItems([]);
      setSelectAll(false);
      setSearchPermissionTerm('');
      setExpandedItems([]);
    }
  }, [open]);

  // Update form value when selectedItems changes
  useEffect(() => {
    if (!data?.username) {
      const permissionIds = selectedItems
        .filter((id) => id.startsWith('perm-'))
        .map((id) => parseInt(id.replace('perm-', ''), 10))
        .filter((id) => !isNaN(id));

      setValue('permissions', permissionIds);
    }
  }, [selectedItems, setValue, data?.username]);

  // Handle select all (matches user-permissions-popup: select/deselect visible/filtered items)
  const handleSelectAll = (event) => {
    const checked = event.target.checked;
    setSelectAll(checked);

    if (checked) {
      const categoryIds = filteredTreeItems.map((cat) => cat.id);
      const appIds = filteredTreeItems.flatMap((cat) => cat.children?.map((app) => app.id) || []);
      const permissionIds = getFilteredPermissionIds.map((id) => `perm-${id}`);
      const allIds = [...categoryIds, ...appIds, ...permissionIds];
      setSelectedItems((prev) => {
        const newSet = new Set([...prev, ...allIds]);
        return Array.from(newSet);
      });
    } else {
      const categoryIds = filteredTreeItems.map((cat) => cat.id);
      const appIds = filteredTreeItems.flatMap((cat) => cat.children?.map((app) => app.id) || []);
      const permissionIds = getFilteredPermissionIds.map((id) => `perm-${id}`);
      const visibleIds = [...categoryIds, ...appIds, ...permissionIds];
      setSelectedItems((prev) => prev.filter((id) => !visibleIds.includes(id)));
    }
  };

  // Handle tree item selection (select-all state based on visible/filtered items)
  const handleItemSelection = (event, itemIds) => {
    const newSelectedItems = Array.from(itemIds);

    const categoryIds = filteredTreeItems.map((cat) => cat.id);
    const appIds = filteredTreeItems.flatMap((cat) => cat.children?.map((app) => app.id) || []);
    const permissionIds = getFilteredPermissionIds.map((id) => `perm-${id}`);
    const allIds = [...categoryIds, ...appIds, ...permissionIds];
    const allSelected = allIds.length > 0 && allIds.every((id) => newSelectedItems.includes(id));
    setSelectAll(allSelected);

    setSelectedItems(newSelectedItems);
  };

  console.log('valuesvalues values', values);
  console.log('valuesvalues data', data);
  // console.log('errorerrorerrorerrorerror errors', errors);

  // console.log('valuesvalues match', match);

  useEffect(() => {
    if (data?.username) {
      reset({
        ...data,
        groups: data?.groups?.map((type) => type.id) || [],
      });
    }
  }, [reset, data?.username]);

  const onSubmit = handleSubmit((formValues) => {
    setLoading(true);

    // FOR EDIT ONLY SEND ==>
    // "full_name",
    // "email", // must be valid email address
    // "gender",  //must be m or f
    // "username",  //must be unique

    (data
      ? UserApiEndpoints.editUser(`edit-user-${data.id}`, {
          id: formValues.id,
          ...(groupsOnly
            ? {}
            : {
                full_name: formValues.full_name,
                email: formValues.email,
                gender: formValues.gender,
                username: formValues.username,
              }),
          groups: formValues.groups,
        })
      : UserApiEndpoints.createUser(`create-user`, formValues)
    )
      .then((res) => {
        enqueueSnackbar(
          data
            ? t('users.form.user_updated_successfully')
            : t('users.form.user_created_successfully')
        );
        handleClose();
        queryClient.invalidateQueries({ queryKey: ['all-users'] });
      })
      .catch((error) => {
        console.log('errorerrorerrorerrorerror', error);
        if (error?.response?.data?.error) {
          enqueueSnackbar(error?.response?.data?.error, { variant: 'error' });
          return;
        } else {
          const responseErrors = error.response.data;
          setServerErrors(responseErrors, setError);
          enqueueSnackbar(t('common.check_form_fields'), { variant: 'error' });
          return;
        }

        // enqueueSnackbar('Something went wrong!', { variant: 'error' });
      })
      .finally(() => {
        setLoading(false);
      });
  });

  function handleDateChange(value) {
    reset({
      ...values,
      match_time: value ?? null,
    });
  }

  const handleDrop = useCallback(
    (acceptedFiles, name) => {
      const file = acceptedFiles[0];

      const newFile = Object.assign(file, {
        preview: URL.createObjectURL(file),
      });
      // console.log('newFilenewFile',newFile)
      if (file) {
        // setValue('banner', newFile, { shouldValidate: true });
        setValue(name, newFile, { shouldValidate: true });
      }
    },
    [setValue]
  );

  return {
    t,
    loading,
    password,
    selectedItems,
    selectAll,
    searchPermissionTerm,
    setSearchPermissionTerm,
    expandedItems,
    setExpandedItems,
    allGroupsList,
    searchTerm,
    setSearchTerm,
    haveAccess,
    havePermissionsAccess,
    haveGroupsAccess,
    isAssigneeTypesLoading,
    groupsData,
    isPermissionsCategorizedLoading,
    permissionsCategorizedList,
    treeItems,
    getAllPermissionIds,
    filteredTreeItems,
    getFilteredPermissionIds,
    handleLoadMore,
    NewProductSchema,
    methods,
    genderOptions,
    handleSubmit,
    control,
    register,
    reset,
    getValues,
    setValue,
    isSubmitting,
    errors,
    watch,
    values,
    handleSelectAll,
    handleItemSelection,
    onSubmit,
    handleDateChange,
    handleDrop,
  };
}
