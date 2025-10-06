import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validations";
import { DataRegister } from "../data";
import { useRegisterUserMutation } from "../lib/AuthenticationSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

interface IFormInput {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  /* ---------------HOOKS------------------------- */
  const navigate = useNavigate();
  const [sentDataRegister, { isLoading }] = useRegisterUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<IFormInput>({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    try {
      const response = await sentDataRegister(data).unwrap();
      toast.success("Registered successfully!");
      console.log(response);

      navigate("/Login");
      reset();
    } catch (error: unknown) {
      if (error && typeof error === "object" && "data" in error) {
        const { data } = error as { data: string };
        toast.error(data);
      } else {
        toast.error("Something went wrong!");
      }
    }

  };

  /* ---------------Render------------------------- */
  const displayInput = DataRegister.map(({ name, type, validate }, idx) => (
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
        {...register(name, validate)}
        error={!!errors[name]}
        helperText={errors[name]?.message}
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
          autoComplete="off" //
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
            Register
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
            {isLoading ? "Registering..." : "Sign up"}
          </Button>
        </Box>
      </Container>
    </>
  );
};

export default Register;
