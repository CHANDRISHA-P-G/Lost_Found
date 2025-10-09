import React, { useState } from "react";
import { Formik, Form } from "formik";
import axios from "axios";
import { toast } from "react-toastify";
import { Typography, Button, Stack, Divider, TextField } from "@mui/material";

function Login() {
  const [loading, setLoading] = useState(false);

  const login = (values) => {
    setLoading(true);
    const payload = {
      email: values.email,
      password: values.password, // plain text
    };

    axios
      .post("http://localhost:5000/api/auth/login", payload)
      .then((response) => {
        setLoading(false);
        if (response.data.user) {
          toast.success("Logged In Successfully!", {
            position: "bottom-right",
            autoClose: 1000,
            theme: "light",
          });
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("user", JSON.stringify(response.data.user));
          window.location.href = "/";
        } else {
          toast.error("Oops 🙁! Email or Password is incorrect!", {
            position: "bottom-right",
            autoClose: 1000,
            theme: "light",
          });
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
        toast.error("Oops 🙁! Error occurred.", {
          position: "bottom-right",
          autoClose: 1000,
          theme: "light",
        });
      });
  };

  return (
    <Stack justifyContent="center" alignItems="center" width="100%" gap="20px" pt="10px">
      {/* Header */}
      <Stack direction="row" width="100%" sx={{ backgroundColor: "primary.main" }} height="125px" gap="4px" alignItems="center" justifyContent="center">
        <Stack spacing={0} position="relative" justifyContent="center" width="100%" maxWidth="1440px" height="125px" overflow="hidden" ml={10}>
          <Typography fontSize="20px" color="white">Log In</Typography>
          <Typography variant="h5" color="white" fontWeight="bold">Welcome Back!</Typography>
        </Stack>
      </Stack>

      {/* Content */}
      <Stack alignItems="center" justifyContent="space-between" mt={3} direction="row">
        <Stack width="50%" display={{ xs: "none", md: "flex" }}>
          <img width="100%" src="https://i.ibb.co/G2k63ys/login-1.png" alt="Login illustration" />
        </Stack>

        <Stack width={{ xs: "100%", md: "400px" }} margin="0 auto">
          <Formik initialValues={{ email: "", password: "" }} onSubmit={(values) => login(values)}>
            {({ values, handleChange }) => (
              <Form>
                <Stack alignItems="start" gap="10px">
                  {/* Form Header */}
                  <Stack padding={{ xs: "1rem", sm: "0" }}>
                    <Typography fontSize="20px" variant="h5"><b>Log In</b></Typography>
                    <Typography fontSize="14px" color="primary.main">Please, fill your information below</Typography>
                  </Stack>

                  {/* Email */}
                  <Stack width="100%" padding={{ xs: "1rem", sm: "0" }}>
                    <TextField sx={{ width: "100%" }} required id="email" type="email" name="email" margin="dense" label="Email" placeholder="email@example.com" size="small" value={values.email} onChange={handleChange} />
                  </Stack>

                  {/* Password */}
                  <Stack width="100%" padding={{ xs: "1rem", sm: "0" }}>
                    <TextField sx={{ width: "100%" }} required id="password" type="password" name="password" margin="dense" label="Password" size="small" value={values.password} onChange={handleChange} />
                  </Stack>

                  {/* Submit */}
                  <Stack direction="row-reverse" sx={{ justifyContent: { xs: "space-between" }, width: "100%", padding: "1rem 0" }}>
                    <Button variant="contained" type="submit" sx={{ color: "white", textTransform: "none", width: "100px", fontSize: "16px", alignSelf: "end" }} size="small" disabled={loading}>
                      {loading ? "Logging in..." : "Login"}
                    </Button>
                  </Stack>
                </Stack>
              </Form>
            )}
          </Formik>

          <Divider sx={{ width: "100%", margin: "1rem 0" }} />

          {/* Footer Info */}
          <Stack justifyContent="center" direction="row" gap="10px" mb="1rem">
            <Typography fontSize="16px">Use your credentials to log in.</Typography>
            <Typography fontSize="16px">
  Don’t have an account? <a href="/sign-up">Sign Up</a>
</Typography>

          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}

export default Login;
