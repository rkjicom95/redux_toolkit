import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "./component/Layout";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import AddPost from "./pages/AddPost";
import View from "./pages/View";
import Edit from "./pages/Edit";
import Services from "./pages/Services";

// simple page components

const App = () => {
  return (
   <>
    <BrowserRouter>
      <Routes>
        {/* Layout route with Header */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="add" element={<AddPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="services" element={<Services/>} />
          <Route path="view/:id" element={<View />} />
          <Route path="edit/:id" element={<Edit />} />
        </Route>
      </Routes>
    </BrowserRouter>
    <ToastContainer />
   </>
  );
};

export default App;
