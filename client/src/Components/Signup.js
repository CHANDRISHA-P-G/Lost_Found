import React, { useState } from "react";
import { Formik, Form } from "formik";
import axios from "axios";
import { toast } from "react-toastify";
import { Typography, Button, Stack, Divider, TextField } from "@mui/material";

function Signup() {
  const [loading, setLoading] = useState(false);

  const signup = (values) => {
    setLoading(true);
    const payload = {
      nickname: values.nickname,
      fullname: values.fullname,
      email: values.email,
      password: values.password,
      img: values.img || "", // optional profile image
    };

    axios
      .post("http://localhost:5000/api/auth/signup", payload)
      .then((response) => {
        setLoading(false);
        if (response.data.user) {
          toast.success("Signup Successful!", {
            position: "bottom-right",
            autoClose: 1000,
            theme: "light",
          });
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("user", JSON.stringify(response.data.user));
          window.location.href = "/"; // redirect after signup
        } else {
          toast.error("Oops 🙁! Signup failed.", {
            position: "bottom-right",
            autoClose: 1000,
            theme: "light",
          });
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
        toast.error(error.response?.data?.message || "Error occurred.", {
          position: "bottom-right",
          autoClose: 1000,
          theme: "light",
        });
      });
  };

  return (
    <Stack justifyContent="center" alignItems="center" width="100%" gap="20px" pt="10px">
      {/* Header */}
      <Stack
        direction="row"
        width="100%"
        sx={{ backgroundColor: "primary.main" }}
        height="125px"
        gap="4px"
        alignItems="center"
        justifyContent="center"
      >
        <Stack spacing={0} position="relative" justifyContent="center" width="100%" maxWidth="1440px" height="125px" overflow="hidden" ml={10}>
          <Typography fontSize="20px" color="white">Sign Up</Typography>
          <Typography variant="h5" color="white" fontWeight="bold">Create an Account</Typography>
        </Stack>
      </Stack>

      {/* Content */}
      <Stack alignItems="center" justifyContent="space-between" mt={3} direction="row">
        <Stack width="50%" display={{ xs: "none", md: "flex" }}>
          <img width="100%" src="https://i.ibb.co/G2k63ys/login-1.png" alt="Signup illustration" />
        </Stack>

        <Stack width={{ xs: "100%", md: "400px" }} margin="0 auto">
          <Formik
            initialValues={{ nickname: "", fullname: "", email: "", password: "", img: "" }}
            onSubmit={(values) => signup(values)}
          >
            {({ values, handleChange }) => (
              <Form>
                <Stack alignItems="start" gap="10px">
                  {/* Form Header */}
                  <Stack padding={{ xs: "1rem", sm: "0" }}>
                    <Typography fontSize="20px" variant="h5"><b>Sign Up</b></Typography>
                    <Typography fontSize="14px" color="primary.main">Fill your details to create an account</Typography>
                  </Stack>

                  {/* Nickname */}
                  <Stack width="100%" padding={{ xs: "1rem", sm: "0" }}>
                    <TextField
                      sx={{ width: "100%" }}
                      required
                      id="nickname"
                      name="nickname"
                      label="Nickname"
                      placeholder="nickname"
                      size="small"
                      value={values.nickname}
                      onChange={handleChange}
                    />
                  </Stack>

                  {/* Full Name */}
                  <Stack width="100%" padding={{ xs: "1rem", sm: "0" }}>
                    <TextField
                      sx={{ width: "100%" }}
                      id="fullname"
                      name="fullname"
                      label="Full Name"
                      placeholder="Full Name"
                      size="small"
                      value={values.fullname}
                      onChange={handleChange}
                    />
                  </Stack>

                  {/* Email */}
                  <Stack width="100%" padding={{ xs: "1rem", sm: "0" }}>
                    <TextField
                      sx={{ width: "100%" }}
                      required
                      id="email"
                      name="email"
                      type="email"
                      label="Email"
                      placeholder="email@example.com"
                      size="small"
                      value={values.email}
                      onChange={handleChange}
                    />
                  </Stack>

                  {/* Password */}
                  <Stack width="100%" padding={{ xs: "1rem", sm: "0" }}>
                    <TextField
                      sx={{ width: "100%" }}
                      required
                      id="password"
                      name="password"
                      type="password"
                      label="Password"
                      size="small"
                      value={values.password}
                      onChange={handleChange}
                    />
                  </Stack>

                  {/* Optional Profile Image */}
                  <Stack width="100%" padding={{ xs: "1rem", sm: "0" }}>
                    <TextField
                      sx={{ width: "100%" }}
                      id="img"
                      name="img"
                      label="Profile Image URL (optional)"
                      size="small"
                      value={values.img}
                      onChange={handleChange}
                    />
                  </Stack>

                  {/* Submit */}
                  <Stack direction="row-reverse" sx={{ justifyContent: { xs: "space-between" }, width: "100%", padding: "1rem 0" }}>
                    <Button
                      variant="contained"
                      type="submit"
                      sx={{ color: "white", textTransform: "none", width: "100px", fontSize: "16px", alignSelf: "end" }}
                      size="small"
                      disabled={loading}
                    >
                      {loading ? "Signing up..." : "Sign Up"}
                    </Button>
                  </Stack>
                </Stack>
              </Form>
            )}
          </Formik>

          <Divider sx={{ width: "100%", margin: "1rem 0" }} />

          {/* Footer Info */}
          <Stack justifyContent="center" direction="row" gap="10px" mb="1rem">
            <Typography fontSize="16px">Already have an account? <a href="/login">Login</a></Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}

export default Signup;
