import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ToggleButton, ToggleButtonGroup, Tooltip } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';
import Iconify from '../iconify';

export default function ViewToggle({ view = 'list', setView, showCalendarView, noGridView }) {
  const isBelowMd = useResponsive('down', 'md');
  const [searchParams, setSearchParams] = useSearchParams();

  // If on screens below md (mobile / tablet), enforce grid view in parent state
  useEffect(() => {
    if (isBelowMd && view === 'list' && setView) {
      setView('grid');
    }
  }, [isBelowMd, view, setView]);

  const handleSetView = (nextView) => {
    if (!nextView) return;
    // On screens smaller than md, enforce grid only - disallow switching to list
    if (isBelowMd && nextView === 'list') return;

    // clone current params
    const newParams = new URLSearchParams(searchParams);

    // update "view"
    newParams.set('view', nextView);

    // apply new params
    setSearchParams(newParams);

    // update local state
    setView?.(nextView);
  };

  const currentView = isBelowMd ? 'grid' : view;

  return (
    <ToggleButtonGroup
      value={currentView}
      exclusive
      onChange={(e, nextView) => {
        if (nextView) {
          handleSetView(nextView);
        }
      }}
      size="small"
      sx={{
        height: 32,
        padding: 0,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        bgcolor: 'background.paper',
        '& .MuiButtonBase-root': {
          padding: 0.2,
        },
      }}
    >
      {!isBelowMd && (
        <Tooltip title="List View">
          <ToggleButton
            value="list"
            aria-label="List View"
            disabled={isBelowMd}
            onClick={() => handleSetView('list')}
            sx={{
              display: { xs: 'none', md: 'inline-flex' },
            }}
          >
            <Iconify icon="system-uicons:list" width={15} />
          </ToggleButton>
        </Tooltip>
      )}

      {!noGridView && (
        <Tooltip title="Grid View">
          <ToggleButton
            value="grid"
            aria-label="Grid View"
            onClick={() => handleSetView('grid')}
          >
            <Iconify icon="si:grid-view-line" width={15} />
          </ToggleButton>
        </Tooltip>
      )}

      {showCalendarView && (
        <Tooltip title="Calendar View">
          <ToggleButton
            value="calendar"
            aria-label="Calendar View"
            onClick={() => handleSetView('calendar')}
          >
            <Iconify icon="mdi:calendar" width={15} />
          </ToggleButton>
        </Tooltip>
      )}
    </ToggleButtonGroup>
  );
}

ViewToggle.propTypes = {
  view: PropTypes.oneOf(['grid', 'list', 'calendar']),
  setView: PropTypes.func,
  showCalendarView: PropTypes.bool,
  noGridView: PropTypes.bool,
};
