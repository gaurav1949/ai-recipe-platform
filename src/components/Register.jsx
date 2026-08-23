import React from 'react'
import { useState } from 'react'
import api from '@/lib/axios';
import { Input } from "@/components/ui/input"
import { BeatLoader, ClipLoader } from 'react-spinners';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from './ui/button';
const Register = ({setTab}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: ""
  });
  const [error, setError] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: ""
  })
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError({
      ...error,
      [e.target.name]: "",
    })
  }
  const handleRegister = async (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.name) {
      newErrors.name = "Name is required";
    }
    if (!formData.email) {
      newErrors.email = "Email is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    else if (formData.password.length < 6) {
      newErrors.password = "Password must be of atleast 6 characters";
    }
    if (!formData.confirm_password) {
      newErrors.confirm_password = "Confirm your Passowrd";
    }
    else if (formData.confirm_password !== formData.password) {
      newErrors.confirm_password = "Passwords does not match";
    }
    if (Object.keys(newErrors).length > 0) {
      setError(newErrors);
      return;
    }
    setLoading(true);
    try {
      const response = await api.post('/auth/register', { name: formData.name, email: formData.email, password: formData.password });
      localStorage.setItem("token", response.data.token);
      setFormData({
        name: "",
        email: "",
        password: "",
        confirm_password: ""
      })
      setError({
        name: "",
        email: "",
        password: "",
        confirm_password: ""
      })
      setTab("login");
    }
    catch (error) {
      console.log(error.response?.data);
    }
    finally {
      setLoading(true);
    }
  }
  return (
    <div className='flex flex-col'>
      <Card className="w-full md:max-w-md max-w-sm mt-4">
        <form onSubmit={handleRegister}>
          <CardContent className="space-y-5">
              <Input type="name" value={formData.name} name="name" placeholder="Enter Name" className="p-4 text-black md:text-xl text-base  rounded-lg w-full h-9" onChange={handleChange} />
              <Input type="email" value={formData.email}  name="email" placeholder="Enter Email" className="p-4 text-black md:text-xl text-base rounded-lg w-full h-9" onChange={handleChange} />
              <Input type="password" value={formData.password} name="password" placeholder="Enter Password" className="p-4 text-black md:text-xl text-base rounded-lg w-full h-9" onChange={handleChange} />
              <Input type="password" value={formData.confirm_password}  name="confirm_password" placeholder="Confirm Password" className="p-4 text-black md:text-xl text-base rounded-lg w-full h-9" onChange={handleChange} />
          </CardContent>
          <div className='flex justify-center items-center mt-3'>
             <Button type="submit" className="bg-orange-600 text-white md:w-105 w-90 text-lg h-8 p-4" disabled={loading}>
                {loading ? <ClipLoader size={14}/> : "Register"}
             </Button>
          </div>
        </form>
      </Card>

    </div>
  )
}

export default Register