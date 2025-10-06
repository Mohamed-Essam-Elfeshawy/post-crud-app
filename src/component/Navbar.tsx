import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Container } from "@mui/material";
import Switch from "@mui/material/Switch";
import { useThemeContext } from "../context/theme-context";
import { Link, useLocation} from "react-router-dom";
import CookiesServices from "../services/CookiesServices";
import type { IAuthResponse } from "../interfaces";
const label = { inputProps: { "aria-label": "Switch demo" } };
const drawerWidth = 240;

export default function Navbar() {
  /* -------------------------COOKIES--------------------------- */
  const dataUser: IAuthResponse | null =
    CookiesServices.get("dataUser") ?? null;
  const user = dataUser?.user;
  /* --------------------------STATE------------------------------ */
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { handlerDarkMode } = useThemeContext();
  const { pathname } = useLocation();
  /* --------------------------HANDLER------------------------------ */
  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };
  const handlerLogout = () => {
    CookiesServices.remove("dataUser", { path: "/" });
    location.replace(pathname);
  };
  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        Blog
      </Typography>
      <Divider />
      <Box
        component={"div"}
        sx={{ display: "flex", flexDirection: "column", mt: 3 }}
      >
        <Button
          variant="contained"
          disableElevation
          sx={{ textTransform: "capitalize" }}
        >
          Login/Register
        </Button>
        <Button size="small" onClick={handlerDarkMode}>
          <Switch
            {...label}
            sx={{
              "& .MuiSwitch-track": {
                backgroundColor: "#ccc",
              },
              "& .MuiSwitch-thumb": {
                backgroundColor: "#fff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              },
            }}
          />
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <AppBar component="nav" position="fixed">
        <Container maxWidth="lg">
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>

            <Link to={"/"} style={{ textDecoration: "none" }}>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  flexGrow: 1,
                  display: {
                    xs: "none",
                    sm: "block",
                    color: "#fff",
                  },
                }}
              >
                Blog
              </Typography>
            </Link>

            <Box
              sx={{
                display: {
                  xs: "none",
                  sm: "block",
                },
              }}
            >
              {user ? (
                `welcome ${user.username}`
              ) : (
                <Link to={"/Login"}>
                  <Button
                    sx={{
                      textTransform: "capitalize",
                      border: "1px solid",
                      borderRadius: "5px",
                    }}
                    variant="contained"
                    disableElevation
                  >
                    Login/Register
                  </Button>
                </Link>
              )}

              <Button size="small" onClick={handlerDarkMode}>
                <Switch
                  {...label}
                  sx={{
                    "& .MuiSwitch-track": {
                      backgroundColor: "#ccc",
                    },
                    "& .MuiSwitch-thumb": {
                      backgroundColor: "#fff",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                    },
                  }}
                />
              </Button>

              {user ? (
                <Button
                  onClick={handlerLogout}
                  sx={{
                    textTransform: "capitalize",
                    border: "1px solid",
                    borderRadius: "5px",
                  }}
                  variant="contained"
                  disableElevation
                >
                  Logout
                </Button>
              ) : null}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <nav>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}
