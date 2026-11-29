import { createContext, useContext } from 'react';

// Context for language + theme; the provider lives in i18n.jsx.
export const PrefsContext = createContext(null);

export function usePrefs() {
  return useContext(PrefsContext);
}
