import React, { useEffect, useState } from "react";
import { setConstraint } from "../constraints";
import axios from "axios";
import { useLocation } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import { Card } from "react-bootstrap";

const ItemPage = () => {
  const location = useLocation();
  const item_id = location.pathname.split("/")[2]; // extract item ID from URL
  const current_user = localStorage.getItem("user_id");

  const [item, setItem] = useState(null);
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await axios.get(`${setConstraint()}/api/items/${item_id}`);
        const data = response.data;

        setItem(data);

        // Prepare image slides
        const slidesArray = [];
        if (data.img && Array.isArray(data.img)) {
          data.img.forEach((item) => {
            slidesArray.push({ image: item });
          });
        }
        setSlides(slidesArray);
      } catch (err) {
        console.error("Error fetching item:", err);
      }
    };

    fetchItem();
  }, [item_id, current_user]);

  if (!item) {
    return <h4 className="text-center mt-5">Loading item details...</h4>;
  }

  return (
    <div className="container mt-4">
      <Card className="shadow p-4 rounded-4 border-0">
        <div className="row">
          <div className="col-md-6 d-flex flex-column align-items-center">
            {slides.length > 0 ? (
              <Carousel variant="dark" className="w-100 rounded-4 overflow-hidden">
                {slides.map((slide, index) => (
                  <Carousel.Item key={index}>
                    <img
                      src={slide.image}
                      alt={`Slide ${index}`}
                      className="d-block w-100 rounded-4"
                      style={{ maxHeight: "400px", objectFit: "cover" }}
                    />
                  </Carousel.Item>
                ))}
              </Carousel>
            ) : (
              <div className="text-center text-muted py-5">No images available</div>
            )}
          </div>

          <div className="col-md-6 mt-4 mt-md-0">
            <h3 className="fw-bold mb-3">{item.name}</h3>
            <p>
              <strong>Description:</strong> {item.description || "No description provided"}
            </p>
            <p>
              <strong>Type:</strong> {item.type}
            </p>
            <p>
              <strong>Location:</strong> {item.location}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(item.date).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </p>
            <p>
              <strong>Contact Number:</strong> {item.number}
            </p>
            <p className="mt-3 text-secondary small">
              Uploaded by: <b>{item.user || "Anonymous"}</b>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ItemPage;
