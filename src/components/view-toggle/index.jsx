
import { ToggleButton, ToggleButtonGroup, Tooltip } from '@mui/material';
import PropTypes from 'prop-types';
import { useSearchParams } from 'react-router-dom';
import Iconify from '../iconify';

export default function ViewToggle({ view = 'list', setView,showCalendarView, noGridView }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // const handleChange = (event, nextView) => {
  //   if (nextView !== null) {
  //     setView(nextView);
  //     onChange?.(nextView); // trigger callback if provided
  //   }
  // };

  const handleSetView = (nextView) => {
    if (!nextView) return;
  
    // clone current params
    const newParams = new URLSearchParams(searchParams);
  
    // update "view"
    newParams.set('view', nextView);
  
    // apply new params
    setSearchParams(newParams);
  
    // update local state
    setView(nextView);
  };

  return (
    <ToggleButtonGroup
      value={view}
      exclusive
      onChange={(e, nextView) => setView(nextView)}
      size="small"
      sx={{
        height: 32,
        padding: 0,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        bgcolor: 'background.paper',
        '& .MuiButtonBase-root': {
          padding: .2
        }
      }}
    >
      <Tooltip title="List View">
        <ToggleButton value="list" aria-label="List View"    onClick={() => handleSetView('list')}>
          <Iconify icon="system-uicons:list" width={15} />
        </ToggleButton>
      </Tooltip>
     {!noGridView && <Tooltip title="Grid View">
        <ToggleButton value="grid" aria-label="Grid View"  onClick={() => handleSetView('grid')}>
          <Iconify icon='si:grid-view-line' width={15} />
        </ToggleButton>
      </Tooltip>}

      {showCalendarView && <Tooltip title="Calendar View">
        <ToggleButton value="calendar" aria-label="Calendar View"  onClick={() => handleSetView('calendar')}>
          <Iconify icon='mdi:calendar' width={15} />
        </ToggleButton>
      </Tooltip>}

    </ToggleButtonGroup>
  );
}

ViewToggle.propTypes = {
  view: PropTypes.oneOf(['grid', 'list']),
  setView: PropTypes.func,
};
