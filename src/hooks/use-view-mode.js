import { useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useResponsive } from './use-responsive';

/**
 * Custom hook to manage responsive view mode (grid vs list).
 * - Enforces 'grid' view on screens below 'md' (mobile and tablet screens).
 * - Allows both 'grid' and 'list' views on 'md' and above screens.
 *
 * @param {'list' | 'grid'} defaultView - Initial view mode on desktop (defaults to 'list')
 * @returns {{ view: 'list' | 'grid', setView: (nextView: string) => void, isBelowMd: boolean }}
 */
export function useViewMode(defaultView = 'list') {
  const isBelowMd = useResponsive('down', 'md');
  const [searchParams] = useSearchParams();

  const [desktopView, setDesktopView] = useState(() => {
    const paramView = searchParams.get('view');
    if (paramView && ['grid', 'list', 'calendar'].includes(paramView)) {
      return paramView;
    }
    return defaultView;
  });

  // On screens below md, enforce 'grid' only; on md and above, allow normal view
  const view = isBelowMd ? 'grid' : desktopView;

  const setView = useCallback(
    (nextView) => {
      if (!nextView) return;
      // Do not allow switching to list view on screens below md
      if (isBelowMd && nextView === 'list') {
        return;
      }
      setDesktopView(nextView);
    },
    [isBelowMd]
  );

  return {
    view,
    setView,
    isBelowMd,
  };
}
