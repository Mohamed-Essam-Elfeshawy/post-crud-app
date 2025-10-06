import { Outlet } from "react-router-dom";
import Navbar from "../component/Navbar";
import { Container } from "@mui/material";



const RootLayout = () => {
  return (
    <>
      <Navbar />
      <Container maxWidth="lg">
        <Outlet />
      </Container>
    </>
  );
};

export default RootLayout;
