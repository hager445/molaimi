import React from "react";
import Footer from "../../../ui/Footer";
import { Outlet } from "react-router-dom";
import Navbar from "../../../ui/Navbar";

export default function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
