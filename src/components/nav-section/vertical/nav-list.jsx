import PropTypes from 'prop-types';
import { useCallback, useEffect, useState } from 'react';

import Collapse from '@mui/material/Collapse';

import { usePathname } from 'src/routes/hooks';
import { useActiveLink } from 'src/routes/hooks/use-active-link';
import { useSearchParams } from 'react-router-dom';
import { matchPath } from 'react-router-dom';

import NavItem from './nav-item';

// ----------------------------------------------------------------------

export default function NavList({ data, depth, slotProps }) {
  const pathname = usePathname();
  const [searchParams] = useSearchParams();

  // Check if path includes query params (like ?whatsapp_phone_id=10)
  const pathHasQueryParams = data.path?.includes('?');
  
  // Get path without query params for matching
  const pathWithoutQuery = pathHasQueryParams ? data.path.split('?')[0] : data.path;
  
  // Special case: For root path '/', use exact matching to prevent it from always being active
  // For all other paths, use deep matching so child routes are also considered active
  const isRootPath = pathWithoutQuery === '/';
  const pathMatches = useActiveLink(pathWithoutQuery, !isRootPath);
  
  let active = pathMatches;
  
  // If path has query params and path matches, also check query params
  if (pathHasQueryParams && pathMatches) {
    const queryString = data.path.split('?')[1];
    if (queryString) {
      // Parse query params from the path
      const pathQueryParams = new URLSearchParams(queryString);
      // Check if all query params in the path match current search params
      let allParamsMatch = true;
      pathQueryParams.forEach((value, key) => {
        if (searchParams.get(key) !== value) {
          allParamsMatch = false;
        }
      });
      active = allParamsMatch;
    }
  }

  // Helper function to check if a path matches the current pathname
  const checkPathMatch = (pathToCheck) => {
    if (!pathToCheck) return false;
    const hasQueryParams = pathToCheck.includes('?');
    const pathWithoutQuery = hasQueryParams ? pathToCheck.split('?')[0] : pathToCheck;
    const isRootPath = pathWithoutQuery === '/';
    return !!matchPath({ path: pathWithoutQuery, end: isRootPath }, pathname);
  };

  // Recursively check if any child or grandchild is active
  const checkChildrenActive = (children) => {
    if (!children) return false;
    return children.some((child) => {
      if (checkPathMatch(child.path)) return true;
      if (child.children) {
        return checkChildrenActive(child.children);
      }
      return false;
    });
  };

  const hasActiveChild = checkChildrenActive(data.children);

  const [openMenu, setOpenMenu] = useState(active || hasActiveChild);

  useEffect(() => {
    // Keep menu open if this item is active or any child is active
    if (active || hasActiveChild) {
      setOpenMenu(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams, active, hasActiveChild]);

  const handleToggleMenu = useCallback(() => {
    if (data.children) {
      setOpenMenu((prev) => !prev);
    }
  }, [data.children]);

  const handleCloseMenu = useCallback(() => {
    setOpenMenu(false);
  }, []);

  return (
    <>
      <NavItem
        open={openMenu}
        onClick={handleToggleMenu}
        //
        title={data.title}
        path={data.path}
        icon={data.icon}
        info={data.info}
        roles={data.roles}
        caption={data.caption}
        disabled={data.disabled}
        notification={data.notification}
        //
        depth={depth}
        hasChild={!!data.children}
        externalLink={data.path.includes('http')}
        currentRole={slotProps?.currentRole}
        //
        active={active}
        className={active ? 'active' : ''}
        iconActive={data.iconActive}
        sx={{
          mb: `${slotProps?.gap}px`,
          ...(depth === 1 ? slotProps?.rootItem : slotProps?.subItem),
        }}
      />

      {!!data.children && (
        <Collapse in={openMenu} unmountOnExit>
          <NavSubList data={data.children} depth={depth} slotProps={slotProps} />
        </Collapse>
      )}
    </>
  );
}

NavList.propTypes = {
  data: PropTypes.object,
  depth: PropTypes.number,
  slotProps: PropTypes.object,
};

// ----------------------------------------------------------------------

function NavSubList({ data, depth, slotProps }) {
  return (
    <>
      {data.map((list) => (
        <NavList key={list.title} data={list} depth={depth + 1} slotProps={slotProps} />
      ))}
    </>
  );
}

NavSubList.propTypes = {
  data: PropTypes.array,
  depth: PropTypes.number,
  slotProps: PropTypes.object,
};
