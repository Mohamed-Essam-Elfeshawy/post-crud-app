import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { DataLogin } from "../data";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { LoginSchema } from "../validations";
import { useLoginUserMutation } from "../lib/AuthenticationSlice";
import toast from "react-hot-toast";
import CookiesServices from "../services/CookiesServices";

interface IFormInput {
  email: string;
  password: string;
}

const Login = () => {
  /* ---------------HOOKS------------------------- */
  const navigate = useNavigate();
  const [sentDataLogin, { isLoading }] = useLoginUserMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IFormInput>({
    resolver: yupResolver(LoginSchema),
  });

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    try {
      const response = await sentDataLogin(data).unwrap();
      toast.success(" Login successfully!");
      console.log(response);

      CookiesServices.set("dataUser", response, { path: "/" });
      reset();
      navigate("/");
    }
    catch (err: unknown) {
    if (err && typeof err === "object" && "data" in err) {
      const error = err as { data: string };
      console.log(error.data);
      toast.error(error.data);
    } else {
      console.error(err);
      toast.error("Something went wrong!");
    }
  }
  };

  /* ---------------Render------------------------- */
  const displayInput = DataLogin.map(({ name, type, validate }, idx) => (
    <Box sx={{ textAlign: "left", my: 1 }} key={idx}>
      <TextField
        label={name}
        type={type}
        fullWidth
        autoComplete="new-password"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            backgroundColor: "transparent !important",
            "& fieldset": {
              borderColor: "rgba(255, 255, 255, 0.23)",
            },
            "&:hover fieldset": {
              borderColor: "rgba(255, 255, 255, 0.5)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "primary.main",
            },
          },
          "& .MuiOutlinedInput-input": {
            backgroundColor: "transparent !important",
            color: "text.primary",
            "&::placeholder": {
              color: "rgba(255, 255, 255, 0.7)",
              opacity: 1,
            },
          },
        }}
        error={!!errors[name]}
        helperText={errors[name]?.message}
        {...register(name, validate)}
      />
    </Box>
  ));

  return (
    <>
      <Container
        maxWidth="sm"
        sx={(theme) => ({
          backgroundColor: theme.palette.background.paper,
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          padding: theme.spacing(4),
          borderRadius: 2,
          boxShadow: 5,
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
        })}
      >
        <Box
          onSubmit={handleSubmit(onSubmit)}
          component="form"
          autoComplete="off"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            textAlign: "center",
            width: "100%",
          }}
          noValidate
        >
          <Typography
            variant="h4"
            sx={{
              mb: 3,
              fontWeight: 600,
              color: "primary.main",
              letterSpacing: "0.5px",
            }}
          >
            Login
          </Typography>

          {/* display inputs */}
          {displayInput}

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              margin: "auto",
              width: "50%",
              mt: 3,
              py: 1.5,
              fontSize: "1.1rem",
              fontWeight: 600,
              textTransform: "none",
              borderRadius: 2,
              boxShadow: 2,
              "&:hover": {
                boxShadow: 4,
              },
            }}
          >
            {isLoading ? "Login......" : "Login"}
          </Button>

          {/* sign up */}
          <Link to={"/Register"}>
            <Button size="small" sx={{ width: "20%", margin: "auto" }}>
              sign up
            </Button>
          </Link>
        </Box>
      </Container>
    </>
  );
};

export default Login;
