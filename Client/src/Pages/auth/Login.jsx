import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { setUser } from "@/redux/authSlice";
import axios from "axios";
import { enqueueSnackbar } from "notistack";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value
    }));
  };
const handleSubmit = (e) => {
  e.preventDefault();
  const { email, password } = input;

  axios.post("http://localhost:8000/api/v1/user/login", { email, password })
    .then((res) => {
  if(res.data.message==="Success"){
      console.log("Success");
      navigate("/"); // Only navigate on success
  }
    })
    .catch((err) => {
      console.error("Login Error:", err);
      enqueueSnackbar("Login Failed", { variant: "error" });
    });
};


  const handleStayWithoutLogin = () => {
    localStorage.setItem("guest", "true"); // save guest mode
    toast.success("Continuing as Guest");
    navigate("/"); // redirect to home page
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-100">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Welcome Back
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Please login or continue as a guest
        </p>
        <form onSubmit={handleSubmit}>
        {/* Email Input */}
        <div className="mb-4">
          <Label className="mb-1">Email Address</Label>
          <input
            placeholder="Enter Your Email"
            type="email"
            name="email"
            value={input.email}
            onChange={handleChange}
          />
        </div>
        {/* Password Input */}
        <div className="mb-4">
          <Label className="mb-1">Password</Label>
          <input
            placeholder="Enter Your Password"
            type="password"
            name="password"
            value={input.password}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="w-full bg-red-500 hover:bg-gray-600">
          Login
        </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-3 text-gray-500">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Stay without login */}
        <Button 
          variant="outline" 
          onClick={handleStayWithoutLogin} 
          className="w-full mb-4"
        >
          Continue as Guest
        </Button>

        <p className="text-center mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;



