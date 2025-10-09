import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import {
  Container,
  Paper,
  Button,
  Typography,
  Stack,
  TextField,
  Select,
  InputLabel,
  MenuItem,
  FormHelperText,
  FormControl,
} from "@mui/material";
import { Formik, Form } from "formik";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase.js";
import * as Yup from "yup";
import PhotoCamera from '@mui/icons-material/PhotoCamera';

const LostItem = () => {
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const getUserId = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    return user ? user._id : null;
  };

  const userToken = localStorage.getItem("token");
  const config = { headers: { token: userToken } };

  const schema = Yup.object().shape({
    name: Yup.string().required("Item name is required"),
    description: Yup.string().required("Description is required"),
    type: Yup.string().required("Item type is required"),
    location: Yup.string().required("Location is required"),
    date: Yup.string().required("Date is required"),
    number: Yup.string().required("Phone number is required"),
  });

  const handleImageUpload = (e) => {
    setImage(e.target.files);
  };

  const handleSubmit = async (values) => {
    try {
      await schema.validate(values, { abortEarly: false });
    } catch (err) {
      const messages = err.inner.map(e => e.message);
      toast.error(messages.join("\n"), { position: "bottom-right", autoClose: 2000 });
      return;
    }

    if (!image || image.length === 0) {
      toast.error("Please upload at least one image", { position: "bottom-right", autoClose: 2000 });
      return;
    }

    setLoading(true);
    try {
      const urls = await Promise.all(
        Array.from(image).map((img) => {
          const storageRef = ref(storage, `/images/${img.name}`);
          return new Promise((resolve, reject) => {
            const uploadTask = uploadBytesResumable(storageRef, img);
            uploadTask.on(
              "state_changed",
              null,
              reject,
              () => getDownloadURL(uploadTask.snapshot.ref).then(resolve).catch(reject)
            );
          });
        })
      );

      const newItem = { ...values, img: urls, userId: getUserId() };
      await axios.post('http://localhost:5000/api/items/newItem', newItem, config);

      toast.success("Item listed successfully!", { position: "bottom-right", autoClose: 2000 });
      setLoading(false);
      window.location.href = "/mylistings";
    } catch (error) {
      console.error(error);
      toast.error("Oops! Something went wrong.", { position: "bottom-right", autoClose: 2000 });
      setLoading(false);
    }
  };

  return (
    <Stack width="100%" pt="60px" alignItems="center">
      <Typography fontSize="30px" color="primary">
        If your item is lost or you found someone's item, post it here!
      </Typography>

      <Formik
        initialValues={{
          name: "",
          description: "",
          type: "",
          location: "",
          date: "",
          number: "",
        }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange }) => (
          <Container component="main" maxWidth="sm" sx={{ mb: 4 }}>
            <Paper variant="outlined" sx={{ my: 6, p: 5 }}>
              <Form>
                <Stack spacing={2}>
                  <Typography variant="h6">Picture</Typography>
                  <Button variant="contained" component="label" endIcon={<PhotoCamera />}>
                    Upload
                    <input hidden accept="image/*" multiple type="file" onChange={handleImageUpload} />
                  </Button>

                  <TextField
                    label="Item Name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    fullWidth
                    required
                    size="small"
                  />

                  <TextField
                    label="Description"
                    name="description"
                    value={values.description}
                    onChange={handleChange}
                    fullWidth
                    multiline
                    required
                    size="small"
                  />

                  <TextField
                    label="Location"
                    name="location"
                    value={values.location}
                    onChange={handleChange}
                    fullWidth
                    required
                    size="small"
                  />

                  {/* Updated Date Field */}
                  <TextField
                    label="Date"
                    name="date"
                    type="date"                   // <-- show calendar picker
                    value={values.date}
                    onChange={handleChange}
                    fullWidth
                    required
                    size="small"
                    InputLabelProps={{ shrink: true }} // <-- keeps label above field
                  />

                  <TextField
                    label="Phone Number"
                    name="number"
                    value={values.number}
                    onChange={handleChange}
                    fullWidth
                    required
                    size="small"
                  />

                  <FormControl fullWidth>
                    <InputLabel id="type-label">Item Type</InputLabel>
                    <Select
                      labelId="type-label"
                      name="type"
                      value={values.type}
                      onChange={handleChange}
                      required
                    >
                      <MenuItem value="Lost">Lost It</MenuItem>
                      <MenuItem value="Found">Found It</MenuItem>
                    </Select>
                    <FormHelperText>Select the type of item</FormHelperText>
                  </FormControl>

                  <Button type="submit" variant="contained" disabled={loading}>
                    {loading ? "Posting..." : "Create Post"}
                  </Button>
                </Stack>
              </Form>
            </Paper>
          </Container>
        )}
      </Formik>
    </Stack>
  );
};

export default LostItem;
