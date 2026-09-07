import { useUserAppearance } from '@/hooks/useUserAppearance';
import PropTypes from 'prop-types';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';

// ----------------------------------------------------------------------

const CrmColorContext = createContext(null);

// ----------------------------------------------------------------------

export function CrmColorProvider({ children }) {
  const [previewColor, setPreviewColor] = useState(null);
  const [previewBackgroundColor, setPreviewBackgroundColor] = useState(null);

  const { appearanceData } = useUserAppearance();

  useEffect(() => {
    if (appearanceData?.appearance) {
      const a = appearanceData.appearance;
      // Ignore the colors in case theme_mode is system
      if (a.theme_mode !== 'system') {
        setPreviewColor(a.primary_color || 'primary.main');
        setPreviewBackgroundColor(a.background_color || 'background.paper');
      }
    }
  }, [appearanceData]);

  const updatePreviewColor = useCallback((color) => {
    setPreviewColor(color);
  }, []);

  const updatePreviewBackgroundColor = useCallback((color) => {
    setPreviewBackgroundColor(color);
  }, []);

  const clearPreviewColor = useCallback(() => {
    setPreviewColor(null);
  }, []);

  const clearPreviewBackgroundColor = useCallback(() => {
    setPreviewBackgroundColor(null);
  }, []);

  return (
    <CrmColorContext.Provider
      value={{
        previewColor,
        previewBackgroundColor,
        updatePreviewColor,
        updatePreviewBackgroundColor,
        clearPreviewColor,
        clearPreviewBackgroundColor,
      }}
    >
      {children}
    </CrmColorContext.Provider>
  );
}

CrmColorProvider.propTypes = {
  children: PropTypes.node,
};

// ----------------------------------------------------------------------

export function useCrmColorContext() {
  const context = useContext(CrmColorContext);

  // Return default values if context is not available (for optional usage)
  if (!context) {
    return {
      previewColor: null,
      previewBackgroundColor: null,
      updatePreviewColor: () => {},
      updatePreviewBackgroundColor: () => {},
      clearPreviewColor: () => {},
      clearPreviewBackgroundColor: () => {},
    };
  }

  return context;
}
