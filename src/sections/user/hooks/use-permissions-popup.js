import { useEffect, useMemo, useRef, useState } from 'react';
import { useSnackbar } from 'notistack';

import i18next from 'i18next';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';

import UserApiEndpoints from 'src/services/user/api';
import { useGetAllPermissionsListCategorized } from 'src/services/user/queries';
import { queryClient } from 'src/utils/react-query';
import { useTranslate } from 'src/locales';

const useUserPermissionsPopup = ({ open, data, handleClose }) => {
  const { t } = useTranslate();
  const [actionLoading, setActionLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [searchPermissionTerm, setSearchPermissionTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState([]);
  const initializedRef = useRef(false);

  const { isLoading: isPermissionsCategorizedLoading, data: permissionsCategorizedList } =
    useGetAllPermissionsListCategorized(i18next.language, true, {
      key: 'list-permissions-categorized',
      // exclude_permissions_of_user_id: data?.id,
      user_id: data?.id,
    });

  // const { isLoading: isUserPermissionsLoading, data: userPermissionsList } = useGetUserPermissionsList(i18next.language, Boolean(data?.id), { user_id: data?.id })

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
        // Check if category label matches
        const categoryMatches = category.label.toLowerCase().includes(searchLower);

        // Filter apps within the category
        const filteredApps =
          category.children
            ?.map((app) => {
              // Check if app label matches
              const appMatches = app.label.toLowerCase().includes(searchLower);

              // Filter permissions within the app
              const filteredPermissions =
                app.children?.filter((permission) =>
                  permission.label.toLowerCase().includes(searchLower)
                ) || [];

              // If app matches or has matching permissions, include it
              if (appMatches || filteredPermissions.length > 0) {
                return {
                  ...app,
                  children: appMatches ? app.children : filteredPermissions,
                };
              }
              return null;
            })
            .filter((app) => app !== null && app.children && app.children.length > 0) || [];

        // If category matches or has matching apps, include it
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

  // Initialize selected items and expanded items based on is_assigned flag when popup opens and data is available
  useEffect(() => {
    if (open && permissionsCategorizedList && treeItems.length > 0 && !initializedRef.current) {
      const assignedItems = [];
      const expanded = [];

      treeItems.forEach((category) => {
        let categoryHasAssigned = false;
        let allCategoryIds = [category.id];

        // Check each app within the category
        category.children?.forEach((app) => {
          let appHasAssigned = false;
          let allAppIds = [app.id];

          // Check each permission within the app
          app.children?.forEach((permission) => {
            if (permission.isAssigned) {
              assignedItems.push(permission.id);
              appHasAssigned = true;
              categoryHasAssigned = true;
            }
            allAppIds.push(permission.id);
          });

          // If app has assigned permissions, add the app itself and expand it
          if (appHasAssigned) {
            assignedItems.push(app.id);
            expanded.push(app.id);
          }
          allCategoryIds.push(...allAppIds);
        });

        // If category has assigned permissions, add the category itself and expand it
        if (categoryHasAssigned) {
          assignedItems.push(category.id);
          expanded.push(category.id);
        }
      });

      setSelectedItems(assignedItems);
      // setExpandedItems(expanded);

      // Update select all state
      const allPermissionIds = getAllPermissionIds.map((id) => `perm-${id}`);
      const allCategoryIds = treeItems.map((cat) => cat.id);
      const allAppIds = treeItems.flatMap((cat) => cat.children?.map((app) => app.id) || []);
      const allIds = [...allCategoryIds, ...allAppIds, ...allPermissionIds];
      const allSelected = allIds.length > 0 && allIds.every((id) => assignedItems.includes(id));
      setSelectAll(allSelected);

      initializedRef.current = true;
    }

    // Reset initialization flag when popup closes
    if (!open) {
      initializedRef.current = false;
    }
  }, [open, permissionsCategorizedList, treeItems, getAllPermissionIds]);

  const NewProductSchema = Yup.object().shape({
    permissions: Yup.array().of(Yup.number().required()).default([]),
  });

  const methods = useForm({
    resolver: yupResolver(NewProductSchema),
  });

  const {
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = methods;

  // Reset form and selections when popup closes
  useEffect(() => {
    if (!open) {
      setSelectedItems([]);
      setSelectAll(false);
      setSearchPermissionTerm('');
      setExpandedItems([]);
      reset({ permissions: [] });
    }
  }, [open, reset]);

  // Update form value when selectedItems changes
  useEffect(() => {
    const permissionIds = selectedItems
      .filter((id) => id.startsWith('perm-'))
      .map((id) => parseInt(id.replace('perm-', ''), 10))
      .filter((id) => !isNaN(id));

    setValue('permissions', permissionIds);
  }, [selectedItems, setValue]);

  // Get all permission IDs from filtered tree (handles nested structure: category -> app -> permission)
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

  // Handle select all
  const handleSelectAll = (event) => {
    const checked = event.target.checked;
    setSelectAll(checked);

    if (checked) {
      // Select all visible items (categories, apps, and permissions from filtered tree)
      const categoryIds = filteredTreeItems.map((cat) => cat.id);
      const appIds = filteredTreeItems.flatMap((cat) => cat.children?.map((app) => app.id) || []);
      const permissionIds = getFilteredPermissionIds.map((id) => `perm-${id}`);
      const allIds = [...categoryIds, ...appIds, ...permissionIds];

      // Merge with existing selected items to preserve selections outside filtered view
      setSelectedItems((prev) => {
        const newSet = new Set([...prev, ...allIds]);
        return Array.from(newSet);
      });
    } else {
      // Deselect only visible items, keep others selected
      const categoryIds = filteredTreeItems.map((cat) => cat.id);
      const appIds = filteredTreeItems.flatMap((cat) => cat.children?.map((app) => app.id) || []);
      const permissionIds = getFilteredPermissionIds.map((id) => `perm-${id}`);
      const visibleIds = [...categoryIds, ...appIds, ...permissionIds];
      setSelectedItems((prev) => prev.filter((id) => !visibleIds.includes(id)));
    }
  };

  // Handle tree item selection
  const handleItemSelection = (event, itemIds) => {
    const newSelectedItems = Array.from(itemIds);

    // Update select all state based on visible/filtered items
    const categoryIds = filteredTreeItems.map((cat) => cat.id);
    const appIds = filteredTreeItems.flatMap((cat) => cat.children?.map((app) => app.id) || []);
    const permissionIds = getFilteredPermissionIds.map((id) => `perm-${id}`);
    const allIds = [...categoryIds, ...appIds, ...permissionIds];
    const allSelected = allIds.length > 0 && allIds.every((id) => newSelectedItems.includes(id));
    setSelectAll(allSelected);

    setSelectedItems(newSelectedItems);
  };

  const onSubmit = handleSubmit((formValues) => {
    setActionLoading(true);
    UserApiEndpoints.addUserPermission(`add-user-permissions-${data.id}`, {
      user_id: data.id,
      ...formValues,
    })
      .then((res) => {
        enqueueSnackbar(t('users.permissions.updated_successfully'));
        queryClient.invalidateQueries({ queryKey: ['list-user-permissions'] });
        queryClient.invalidateQueries({ queryKey: ['list-permissions-categorized'] });
        handleClose();
      })
      .catch((error) => {
        enqueueSnackbar(error?.response?.data?.error || t('common.something_went_wrong'), {
          variant: 'error',
        });
      })
      .finally(() => {
        setActionLoading(false);
      });
  });

  return {
    t,
    actionLoading,
    isPermissionsCategorizedLoading,
    selectedItems,
    selectAll,
    searchPermissionTerm,
    setSearchPermissionTerm,
    expandedItems,
    setExpandedItems,
    filteredTreeItems,
    methods,
    errors,
    handleSelectAll,
    handleItemSelection,
    onSubmit,
  };
};

export default useUserPermissionsPopup;
