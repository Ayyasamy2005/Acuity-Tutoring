import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/components/ui/radio-group";
import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Signup = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault(); // ✅ Fixed comma
  axios.post("http://localhost:8000/api/v1/user/register",{name:user.name,email:user.email,password:user.password,role:user.role})
    .then((res)=>{
      if (res.data.message==="User registered successfully") {
      navigate("/login");
      toast.success(res.data.message);
    } else {
      toast.error("Something went wrong");
    }
    })
  .catch ((error)=>{
  console.error("Signup Error:", error.response?.data || error.message);
  toast.error(error.res?.data?.message || "Signup Failed");
})

};

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Create Your Account
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Join us today! It's quick and easy
        </p>
        {/* Name Input */}
        <div className="mb-4">
          <Label className="mb-1">Full Name</Label>
          <Input
            placeholder="Enter Your Name"
            name="name"
            value={user.name}
            onChange={handleChange}
            type="text"
            id="name"
          />
        </div>
        {/* Email Input */}
        <div className="mb-4">
          <Label className="mb-1">Email Address</Label>
          <Input
            placeholder="Enter Your Email"
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
        </div>
        {/* Password Input */}
        <div className="mb-4">
          <Label className="mb-1">Password</Label>
          <Input
            type="password"
            placeholder="Enter Your Password"
            name="password"
            value={user.password}
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <Label>Role</Label>
          <RadioGroup className="flex gap-4 mt-2 peer">
            <div className="flex items-center space-x-2">
              <Input
                type="radio"
                id="role1"
                name="role"
                value="student"
                checked={user.role === "student"}
                onChange={handleChange}
              />
              <Label htmlFor="role1">Student</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Input
                type="radio"
                id="role2"
                name="role"
                value="instructor"
                checked={user.role === "instructor"}
                onChange={handleChange}
              />
              <Label htmlFor="role2">Instructor</Label>
            </div>
          </RadioGroup>
        </div>
        <Button
          onClick={handleSubmit}
          className="w-full bg-blue-500 hover:bg-blue-600"
        >
          Signup
        </Button>
        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
