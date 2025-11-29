import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Common Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Main Pages
import Home from "./Pages/Home";
import Courses from "./Pages/Courses";         
import About from "./Pages/About";
import Plans from "./Pages/Plans";
import Contact from "./Pages/Contact"; 


// Admin Pages
import Admin from "./Pages/admin/Admin";
import Dashboard from "./Pages/admin/Dashboard";

import Login from "./Pages/auth/Login";
import Signup from "./Pages/auth/Signup";
const isGuest = localStorage.getItem("guest") === "true";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
      </>
    ),
  },
  {
    path: "/contact",
    element: (
      <>
        <Navbar />
        <Contact />
      </>
    ),
  },
  
  {
    path: "/courses",
    element: (
      <>
        <Navbar />
        <Courses />
      </>
    ),
  },

  {
    path: "/Login",
    element: (
      <>
        <Navbar />
        <Login />
      </>
    ),
  },
  {
    path: "/Signup",
    element: (
      <>
        <Navbar />
        <Signup />
      </>
    ),
  },
  {
    path: "/about",
    element: (
      <>
        <Navbar />
        <About />
      </>
    ),
  },
  {
    path: "/plans",
    element: (
      <>
        <Navbar />
        <Plans />
      </>
    ),
  },
  {
    path: "/admin",
    element: (
      <>
        <Navbar />
        <Admin />
      </>
    ),
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      
    ],
  },
]);

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <Footer />
    </>
  );
};

export default App;
