import { createContext, useContext } from "react";

interface ThemeContextProps {
  switchDark: boolean;
  handlerDarkMode: () => void;
}

export const ThemeContext = createContext<ThemeContextProps | null>(null);
export const useThemeContext = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx)
    throw new Error(
      "useThemeContext must be used inside ThemeContext.Provider"
    );
  return ctx;
};
