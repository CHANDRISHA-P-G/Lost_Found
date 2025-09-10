import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FcAbout, FcOvertime } from "react-icons/fc";
import { Link } from "react-router-dom";
import { setConstraint } from "../constraints";
import {
  Button,
  Typography,
  Card,
  CardContent,
  Avatar,
  Stack,
  Pagination,
} from "@mui/material";
import Axios from "axios";

// Pagination component
const Paginationn = ({ page, setPage, max }) => {
  const handleChange = (event, value) => setPage(value);
  return (
    <Pagination
      sx={{ pt: "40px" }}
      count={max}
      page={page}
      onChange={handleChange}
      showLastButton
      showFirstButton
    />
  );
};

// ReadMore component
const ReadMore = ({ children }) => {
  const text = children;
  const [isReadMore, setIsReadMore] = useState(true);
  return (
    <Typography fontSize="16px" color="black">
      {isReadMore ? text.slice(0, 30) : text}
      <span
        onClick={() => setIsReadMore(!isReadMore)}
        style={{ color: "blue", cursor: "pointer", marginLeft: "4px" }}
      >
        {isReadMore ? "...." : " show less"}
      </span>
    </Typography>
  );
};

export default function FoundItems() {
  const [user_info] = useState(JSON.parse(localStorage.getItem("user")));
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [maxPages, setMaxPages] = useState(1);

  setConstraint(true);

  useEffect(() => {
    Axios.get("http://localhost:5000/api/items")
      .then((res) => {
        const allItems = res.data.items.reverse();
        const foundItems = allItems.filter((i) => i.type === "Found");
        const itemsPerPage = 9;
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        setItems(foundItems.slice(startIndex, endIndex));
        setMaxPages(Math.ceil(foundItems.length / itemsPerPage));
      })
      .catch((err) => console.error("Error fetching items:", err));
  }, [page]);

  return (
    <>
      {/* Top Banner */}
      <Stack
        direction="row"
        width="100%"
        sx={{ backgroundColor: "primary.main" }}
        height="125px"
        alignItems="center"
        justifyContent="center"
      >
        <Stack
          spacing={0}
          justifyContent="center"
          width="100%"
          maxWidth="1440px"
          height="125px"
          ml={{ xs: 3, sm: 5, md: 10 }}
        >
          <Typography fontSize={{ xs: "18px", sm: "22px", md: "25px" }} color="white">
            Welcome {user_info?.nickname} 👋!
          </Typography>
          <Typography fontSize={{ xs: "17px", sm: "21px", md: "23px" }} color="white" fontWeight="bold">
            Here you can find the Found Items
          </Typography>
        </Stack>
      </Stack>

      {/* Items Grid */}
      <Stack pt="20px" direction="row" justifyContent="center" flexWrap="wrap" gap="24px" maxWidth="1440px" mx="auto">
        {items.map((item) => {
          const createdAt = new Date(item.createdAt).toLocaleString();
          const isUser = item.userId === user_info?._id;
          return (
            <motion.div key={item._id} whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
              <Card sx={{ width: { xs: "100%", sm: "280px" }, height: "auto", boxShadow: "0px 4px 4px rgba(0,0,0,0.25)" }}>
                <CardContent sx={{ padding: "12px", gap: "16px" }}>
                  {/* Image */}
                  <Stack alignItems="center" justifyContent="center" sx={{ backgroundColor: "#9CC0DF", height: "200px", borderRadius: "8px", mb: 2 }}>
                    <Avatar src={Array.isArray(item.img) ? item.img[0] : item.img} sx={{ width: "190px", height: "190px" }} />
                  </Stack>

                  {/* Name */}
                  <Typography noWrap gutterBottom fontSize="22px" fontWeight="bold" sx={{ mb: 1 }}>
                    {item.name}
                  </Typography>

                  {/* Description */}
                  <Stack direction="row" gap="10px" alignItems="center">
                    <FcAbout fontSize="22px" />
                    <ReadMore>{item.description}</ReadMore>
                  </Stack>

                  {/* Date */}
                  <Stack direction="row" gap="10px" alignItems="center" mt={1} mb={2}>
                    <FcOvertime fontSize="22px" />
                    <Typography fontSize="16px" color="black" noWrap>{createdAt}</Typography>
                  </Stack>

                  {/* More Details Button */}
                  <motion.div whileTap={{ scale: 0.98 }}>
                    <Button
                      component={Link}
                      to={`/${encodeURIComponent(item.name)}?cid=${item._id}&type=${item.type}/${isUser}`}
                      variant="contained"
                      color="primary"
                      sx={{ textTransform: "none", width: "150px", borderRadius: "8px" }}
                    >
                      More Details
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </Stack>

      {/* Pagination */}
      <Paginationn page={page} setPage={setPage} max={maxPages} />
    </>
  );
}
