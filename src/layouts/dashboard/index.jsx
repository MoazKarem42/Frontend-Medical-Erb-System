import PropTypes from 'prop-types';

import Box from '@mui/material/Box';

import { useBoolean } from 'src/hooks/use-boolean';
import { useResponsive } from 'src/hooks/use-responsive';

import { NotificationProvider } from 'src/contexts/notification-context';

import { useSettingsContext } from 'src/components/settings';

import Main from './main';
import Header from './header';
import NavMini from './nav-mini';
import NavVertical from './nav-vertical';
import NavHorizontal from './nav-horizontal';
import { useNavData } from './config-navigation';

// ----------------------------------------------------------------------

export default function DashboardLayout({ children }) {
  const settings = useSettingsContext();

  const lgUp = useResponsive('up', 'lg');

  const nav = useBoolean();

  const isHorizontal = settings.themeLayout === 'horizontal';

  const isMini = settings.themeLayout === 'mini';

  const navData = useNavData();
  const contactsCount = 0;

  const updatedNavDataItems = navData?.[0].items?.map((data) => ({
    ...data,
    ...(data?.path === '/contacts' && { notification: contactsCount?.unread }),
  }));

  const renderNavMini = (
    <NavMini
      navData={navData?.map((group, index) => ({
        ...group,
        items: index === 0 ? updatedNavDataItems : group.items,
      }))}
    />
  );

  const renderHorizontal = <NavHorizontal />;

  const renderNavVertical = (
    <NavVertical
      navData={navData?.map((group, index) => ({
        ...group,
        items: index === 0 ? updatedNavDataItems : group.items,
      }))}
      openNav={nav.value}
      onCloseNav={nav.onFalse}
    />
  );

  const renderLayoutContent = () => {
    if (isHorizontal) {
      return (
        <>
          <Header onOpenNav={nav.onTrue} />
          {lgUp ? renderHorizontal : renderNavVertical}

          <Main>{children}</Main>
        </>
      );
    }

    if (isMini) {
      return (
        <>
          <Header />

          <Box
            sx={{
              minHeight: 1,
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
            }}
          >
            {lgUp ? renderNavMini : renderNavVertical}

            <Main>{children}</Main>
          </Box>
        </>
      );
    }

    return (
      <>
        <Header onOpenNav={nav.onTrue} />
        <Box
          sx={{
            minHeight: 1,
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
          }}
        >
          {renderNavVertical}

          <Main>{children}</Main>
        </Box>
      </>
    );
  };

  return <NotificationProvider>{renderLayoutContent()}</NotificationProvider>;
}

DashboardLayout.propTypes = {
  children: PropTypes.node,
};
