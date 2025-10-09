import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Login from "./Components/Login";
import Signup from "./Components/Signup";
import LostItems from "./Components/LostItems";
import FoundItems from "./Components/FoundItems";
import Home from "./Components/Home";
import ItemPage from "./Components/ItemPage";
import LostItem from "./Components/Lost_item";
import MyListings from "./Components/MyListings";
import Layout from "./layout";
import SearchChat from "./Searchchat";
//import SearchChat from "./components/SearchChat";

// Initialize OneSignal if needed
window.OneSignal = window.OneSignal || [];
// eslint-disable-next-line no-unused-vars
const OneSignal = window.OneSignal;

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/log-in" element={<Login />} />
          <Route path="/sign-up" element={<Signup />} />
          <Route path="/lostitems" element={<LostItems />} />
          <Route path="/founditems" element={<FoundItems />} />
          <Route path="/postitem" element={<LostItem />} />
          <Route path="/mylistings" element={<MyListings />} />
          <Route path="/:item" element={<ItemPage />} />
          <Route path="/*" element={<Home />} />
          <Route path="/chat" element={<SearchChat />} />
        </Routes>
        <ToastContainer />
      </Layout>
    </BrowserRouter>
  );
}

export default App;
