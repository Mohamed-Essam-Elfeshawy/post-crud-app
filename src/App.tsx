import { RouterProvider } from "react-router-dom";
import router from "./router";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useState } from "react";
import { ThemeContext } from "./context/theme-context";
import { Toaster } from "react-hot-toast";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#90caf9",
    },
    success: {
      main: "#66bb6a",
      contrastText: "#fff",
    },
    error: {
      main: "#ef5350",
      contrastText: "#fff",
    },
  },
});

const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    success: {
      main: "#2e7d32",
      contrastText: "#fff",
    },
    error: {
      main: "#d32f2f",
      contrastText: "#fff",
    },
  },
});

const App = () => {
  /* --------------------state--------------- */
  const [switchDark, setSwitchDark] = useState(true);
  /* ---------------handler--------------- */
  const handlerDarkMode = () => {
    setSwitchDark(!switchDark);
  };
  return (
    <ThemeContext.Provider value={{ switchDark, handlerDarkMode }}>
      <ThemeProvider theme={switchDark ? darkTheme : lightTheme}>
        <CssBaseline />
        <>
          <RouterProvider router={router} />
          <Toaster position="top-center" reverseOrder={false} />
        </>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export default App;
