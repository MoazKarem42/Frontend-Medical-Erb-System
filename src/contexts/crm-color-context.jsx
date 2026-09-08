import PropTypes from 'prop-types';
import { createContext, useCallback, useContext, useState } from 'react';

// ----------------------------------------------------------------------

const CrmColorContext = createContext(null);

// ----------------------------------------------------------------------

export function CrmColorProvider({ children }) {
  const [previewColor, setPreviewColor] = useState(null);
  const [previewBackgroundColor, setPreviewBackgroundColor] = useState(null);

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